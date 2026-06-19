import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Body parsing
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Multer in-memory storage for file uploads (essential for read-only serverless environments like Vercel)
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: {
    fileSize: 40 * 1024 * 1024 // 40MB maximum size (suitable for media/short reels)
  }
});

// Resonable local db path fallback
const LOCAL_DB_PATH = path.join(process.cwd(), "annysmusic_db_local.json");

// Helper: Check if Cloudinary is fully configured in current env
function isCloudinaryConfigured(): boolean {
  return !!(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

// Lazy Cloudinary configuration
if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  console.log("Cloudinary initialized successfully with cloud configuration.");
} else {
  console.warn(
    "⚠️ Cloudinary is not configured. Media storage will fall back to in-memory/base64, and DB will fall back to local disk storage."
  );
}

// REST backend storage cache
let memoryDb: any = null;

// Get Database from Cloudinary (Single file cloud-sync database)
async function fetchCloudDb(): Promise<any> {
  // 1. Check if Cloudinary is configured
  if (!isCloudinaryConfigured()) {
    return fetchLocalBackup();
  }

  try {
    // Request raw JSON file directly from Cloudinary CDN using cache-busting query param
    const cloudUrl = `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/raw/upload/annysmusic_db.json?t=${Date.now()}`;
    console.log(`Cloud DB pulling from: ${cloudUrl}`);
    const response = await fetch(cloudUrl, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log("Cloud DB sync successful!");
      memoryDb = data;
      // Persist local backup just in case
      try {
        fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), "utf-8");
      } catch (err) {
        console.warn("Could not save local fs backup:", err);
      }
      return data;
    } else {
      console.log(`Cloud database file not found on CDN (status: ${response.status}). Initializing from local fallback.`);
      return fetchLocalBackup();
    }
  } catch (error) {
    console.warn("Could not download Cloud DB, pulling local backup:", error);
    return fetchLocalBackup();
  }
}

// Save Database to Cloudinary and backup locally
async function saveCloudDb(data: any): Promise<void> {
  memoryDb = data;

  // Always write local backup
  try {
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.warn("Failed writing local backup:", err);
  }

  if (!isCloudinaryConfigured()) {
    console.log("Saved DB locally only (Cloudinary is missing configuration).");
    return;
  }

  // Upload to Cloudinary as raw resource overwriting previous
  try {
    const jsonString = JSON.stringify(data, null, 2);
    
    return new Promise<void>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: "raw",
          public_id: "annysmusic_db.json",
          overwrite: true,
          invalidate: true,
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary database sync error:", error);
            reject(error);
          } else {
            console.log("Cloud database synchronized on Cloudinary successfully.");
            resolve();
          }
        }
      );
      uploadStream.end(Buffer.from(jsonString, "utf-8"));
    });
  } catch (error) {
    console.error("Failed synchronizing DB to Cloudinary:", error);
  }
}

function fetchLocalBackup(): any {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      const raw = fs.readFileSync(LOCAL_DB_PATH, "utf-8");
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn("Error reading local DB:", e);
  }
  return null;
}

// ---------------- API ENDPOINTS ----------------

// Fetch full sync database state with absolute zero caching across Vercel, CDNs, & mobile viewports
app.get("/api/db", async (req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  try {
    const data = await fetchCloudDb();
    if (data) {
      res.json({ success: true, data });
    } else {
      res.json({ success: true, data: null, message: "No data stored yet, using defaults" });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update database state
app.post("/api/db", async (req, res) => {
  try {
    const { data } = req.body;
    if (!data) {
      return res.status(400).json({ success: false, error: "Missing data payload" });
    }
    await saveCloudDb(data);
    res.json({ success: true, message: "Database synchronized successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Media upload endpoint (images, audio, video)
app.post("/api/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: "No file provided for transfer" });
  }

  console.log(`Received file upload request: Name="${req.file.originalname}" Size=${req.file.size}bytes Mime="${req.file.mimetype}"`);

  // Detect context resource type (image, video, auto)
  let folder = "annysmusic_assets";
  let resourceType: "image" | "video" | "raw" | "auto" = "auto";
  
  if (req.file.mimetype.startsWith("audio/")) {
    resourceType = "raw";
    folder = "annysmusic_audio";
  } else if (req.file.mimetype.startsWith("video/")) {
    resourceType = "video";
    folder = "annysmusic_videos";
  } else if (req.file.mimetype.startsWith("image/")) {
    resourceType = "image";
    folder = "annysmusic_images";
  }

  // Fallback to Base64 in-memory if Cloudinary configuration is absent
  if (!isCloudinaryConfigured()) {
    console.log("No Cloudinary credentials. Falling back to temporary in-memory base64 response.");
    const b64 = req.file.buffer.toString("base64");
    const mime = req.file.mimetype;
    const fallbackUrl = `data:${mime};base64,${b64}`;
    return res.json({
      success: true,
      url: fallbackUrl,
      isLocalFallback: true,
      message: "Uploaded as base64 data URL because Cloudinary is unconfigured."
    });
  }

  try {
    // Create the promise wrapper around stream upload to feed buffer blocks directly to Cloudinary
    const resultUrl = await new Promise<string>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType,
          // Automates optimized transformation and compatible stream conversions for older or mobile viewports
          transformation: resourceType === "video" ? [
            { codec: "h264", bit_rate: "1m" }, // Ensures high compatibility across older iPhones/Android
            { quality: "auto" }
          ] : [{ quality: "auto" }],
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            // Guarantee HTTPS for everything
            const secureUrl = result?.secure_url || result?.url;
            resolve(secureUrl || "");
          }
        }
      );
      uploadStream.end(req.file!.buffer);
    });

    console.log(`Success: File uploaded to Cloudinary: ${resultUrl}`);
    res.json({ success: true, url: resultUrl });
  } catch (error: any) {
    console.error("Cloudinary direct upload failed:", error);
    res.status(500).json({ success: false, error: error.message || "Failed uploading file to Cloud" });
  }
});

// Check Cloudinary Settings Status
app.get("/api/cloudinary-status", (req, res) => {
  res.json({
    configured: isCloudinaryConfigured(),
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || null,
    hasApiKey: !!process.env.CLOUDINARY_API_KEY
  });
});

// Vite middleware integration / static routes routing
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched and ready at: http://localhost:${PORT}`);
  });
}

initServer().catch(err => {
  console.error("Failed to boot full-stack server-side application:", err);
});
