import React, { createContext, useContext, useState, useEffect } from 'react';
import { Track, Video, GalleryImage, EventItem, Testimonial, Booking, SocialLinks, ArtistInfo, HeroContent } from '../types';

interface DataContextType {
  tracks: Track[];
  videos: Video[];
  gallery: GalleryImage[];
  events: EventItem[];
  testimonials: Testimonial[];
  bookings: Booking[];
  socialLinks: SocialLinks;
  artistInfo: ArtistInfo;
  heroContent: HeroContent;
  adminEmail: string;
  adminPass: string;
  adminName: string;
  isDbReady: boolean;
  
  // Setters/CRUD actions
  addTrack: (track: Omit<Track, 'id' | 'plays'> & { audioFile?: File }) => Promise<void>;
  deleteTrack: (id: string) => Promise<void>;
  
  addVideo: (video: Omit<Video, 'id' | 'views' | 'date' | 'thumbnailUrl'> & { videoFile?: File }) => Promise<void>;
  deleteVideo: (id: string) => Promise<void>;
  
  addGalleryImage: (image: Omit<GalleryImage, 'id' | 'date'> & { file?: File }) => Promise<void>;
  deleteGalleryImage: (id: string) => Promise<void>;
  
  addEvent: (event: Omit<EventItem, 'id'>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'timestamp'>) => Promise<Booking>;
  updateBookingStatus: (id: string, status: Booking['status']) => Promise<void>;
  replyToBooking: (id: string, message: string) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  
  updateSocialLinks: (links: SocialLinks) => Promise<void>;
  updateArtistInfo: (info: ArtistInfo) => Promise<void>;
  updateHeroContent: (content: HeroContent) => Promise<void>;
  updateAdminCredentials: (email: string, pass: string, name: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Default Seed Data
const defaultTracks: Track[] = [
  { id: '1', title: 'Whispering Strings (Acoustic Single)', category: 'Single', year: '2026', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', plays: 12430 },
  { id: '2', title: 'Sunset Serenade (Soul Remix)', category: 'Mix', year: '2025', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', plays: 48900 },
  { id: '3', title: 'Infinite Echoes - Extended Album Track', category: 'Album', year: '2026', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', plays: 8905 }
];

const defaultVideos: Video[] = [
  { id: '1', title: 'AnnySMusic Live at Royal Symphony Hall 2026', url: 'https://www.youtube.com/watch?v=kYI9gE6k75E', type: 'Video', thumbnailUrl: 'https://img.youtube.com/vi/kYI9gE6k75E/mqdefault.jpg', views: 245000, date: '2026-03-12' },
  { id: '2', title: 'Soulful Harmonies Acoustic Cover Session', url: 'https://www.youtube.com/watch?v=F_S9gE6k75E', type: 'Video', thumbnailUrl: 'https://img.youtube.com/vi/F_S9gE6k75E/mqdefault.jpg', views: 89300, date: '2026-01-20' },
  { id: '3', title: 'Magical Violin Improvisation (Short Reel)', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', type: 'Reel', thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg', views: 1200000, date: '2026-05-02' }
];

const defaultGallery: GalleryImage[] = [
  { id: '1', title: 'Live on Stage - Main Arena Concert', category: 'Stage', imageUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=600', date: '2026-04-10' },
  { id: '2', title: 'Studio Session Recording Album Tracks', category: 'Studio', imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=600', date: '2026-02-15' },
  { id: '3', title: 'Setting Up Stages behind the scenes', category: 'BTS', imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600', date: '2026-03-01' }
];

const defaultEvents: EventItem[] = [
  { id: '1', title: 'Grand Royal Wedding Extravaganza', date: '2026-11-20', time: '18:00', venue: 'Palace Symphony Grounds, Udaipur', location: 'Rajasthan, India' },
  { id: '2', title: 'Harmony & Beats Music Festival', date: '2026-12-05', time: '20:30', venue: 'Arena Dome Star, Mumbai', location: 'Maharashtra, India' },
  { id: '3', title: 'Exclusive Symphony Gala Concert', date: '2027-01-15', time: '19:00', venue: 'Grand Auditorium, Goa', location: 'Goa, India' }
];

const defaultTestimonials: Testimonial[] = [
  { id: '1', name: 'Rajesh & Shreya Singhania', role: 'Wedding Couple', comment: 'AnnySMusic made our wedding magical! The acoustic performance blew away all our guests. Literally the best soundtrack for our story!', rating: 5 },
  { id: '2', name: 'Vikram Seth', role: 'Event Producer, Star Fest', comment: "Unbelievable crowd control and pristine audio fidelity. Anny's energy is completely contagious. A high-class professional of the finest order.", rating: 5 },
  { id: '3', name: 'Prerna Desai', role: 'Corporate Client', comment: 'Highly coordinated, beautifully timed, and exceptionally classy transitions. Recommending to everyone looking for premium musical acts.', rating: 5 }
];

const defaultSocialLinks: SocialLinks = {
  whatsapp: '9518795374',
  instagram: 'https://www.instagram.com/annyremix_org',
  instagramUsername: 'annyremix_org',
  youtube: 'https://www.youtube.com/@annyremixorgofficial?si=BonytHZ2TMSf8mzR',
  facebook: 'https://www.instagram.com/annyremix_org',
  email: 'annyshinde43@gmail.com',
  instagramRemix: 'https://www.instagram.com/annyremix_org',
  instagramRemixUsername: 'annyremix_org'
};

const defaultArtistInfo: ArtistInfo = {
  name: 'Anny',
  title: 'Elite Performer & Modern Composer',
  bio: 'AnnySMusic is an award-winning modern music artist, performer, and composer. Merging soulful acoustic harmonies with glowing electric pulses, she has performed over 500+ private luxury weddings, high-energy music festivals, and elite corporate events globally. Renowned for creating deep emotional resonance, Anny transforms every special occasion into a timeless, unforgettable celebration.',
  profileImg: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=800',
  eventsPerformed: 520,
  happyClients: 480,
  yearsExperience: 8,
  citiesCovered: 45
};

const defaultHeroContent: HeroContent = {
  heading: 'Every Celebration Deserves a Perfect Soundtrack',
  subheading: 'Creating unforgettable musical experiences for weddings, cultural events, festivals and special occasions.',
  videoUrl: '', 
  backgroundImg: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200'
};

// Convert audio or image File to Base64 String as dynamic fallback
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

// YouTube Link Parser
const getYoutubeId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export const getIgUsername = (url: string): string => {
  if (!url) return 'annyremix_org';
  const clean = url.trim().replace(/\/$/, "");
  const parts = clean.split('/');
  const last = parts[parts.length - 1];
  if (last && last.toLowerCase() !== 'instagram.com') {
    return last.split('?')[0];
  }
  return 'annyremix_org';
};

import { isSupabaseConfigured, getSupabaseClient } from '../lib/supabase';

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tracks, setTracks] = useState<Track[]>(defaultTracks);
  const [videos, setVideos] = useState<Video[]>(defaultVideos);
  const [gallery, setGallery] = useState<GalleryImage[]>(defaultGallery);
  const [events, setEvents] = useState<EventItem[]>(defaultEvents);
  const [testimonials] = useState<Testimonial[]>(defaultTestimonials);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>(defaultSocialLinks);
  const [artistInfo, setArtistInfo] = useState<ArtistInfo>(defaultArtistInfo);
  const [heroContent, setHeroContent] = useState<HeroContent>(defaultHeroContent);
  const [adminEmail, setAdminEmail] = useState<string>('annyshinde43@gmail.com');
  const [adminPass, setAdminPass] = useState<string>('Anny@5374');
  const [adminName, setAdminName] = useState<string>('Anny');
  const [isDbReady, setIsDbReady] = useState<boolean>(false);

  // Helper: Post files directly to Supabase storage bucket named "media"
  const uploadFileToCloud = async (file: File): Promise<string> => {
    const client = getSupabaseClient();
    if (!client) {
      console.warn('Supabase not configured, using local base64 fallback.');
      return fileToBase64(file);
    }

    try {
      const fileExt = file.name.split('.').pop() || '';
      const cleanFileName = file.name.replace(/[^a-zA-Z0-9]/g, '_');
      const fileName = `${Date.now()}-${cleanFileName}.${fileExt}`;
      const filePath = `uploads/${fileName}`;

      const { data, error } = await client.storage
        .from('media')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        throw error;
      }

      const { data: { publicUrl } } = client.storage
        .from('media')
        .getPublicUrl(filePath);

      console.log('Successfully uploaded file to Supabase Storage bucket (media):', publicUrl);
      return publicUrl;
    } catch (e: any) {
      console.error('Supabase storage upload error:', e);
      throw new Error(e?.message || 'Error occurred during Supabase file upload.');
    }
  };

  // Helper: Synchronize state changes to Supabase Database
  const syncStateToCloud = async (overrides: {
    tracks?: Track[];
    videos?: Video[];
    gallery?: GalleryImage[];
    events?: EventItem[];
    bookings?: Booking[];
    socialLinks?: SocialLinks;
    artistInfo?: ArtistInfo;
    heroContent?: HeroContent;
    adminEmail?: string;
    adminPass?: string;
    adminName?: string;
  }) => {
    const nextTracks = overrides.tracks !== undefined ? overrides.tracks : tracks;
    const nextVideos = overrides.videos !== undefined ? overrides.videos : videos;
    const nextGallery = overrides.gallery !== undefined ? overrides.gallery : gallery;
    const nextEvents = overrides.events !== undefined ? overrides.events : events;
    const nextBookings = overrides.bookings !== undefined ? overrides.bookings : bookings;
    
    let nextSocialLinks = overrides.socialLinks !== undefined ? overrides.socialLinks : socialLinks;
    const nextArtistInfo = overrides.artistInfo !== undefined ? overrides.artistInfo : artistInfo;
    const nextHeroContent = overrides.heroContent !== undefined ? overrides.heroContent : heroContent;
    let nextEmail = overrides.adminEmail !== undefined ? overrides.adminEmail : adminEmail;
    const nextPass = overrides.adminPass !== undefined ? overrides.adminPass : adminPass;
    const nextName = overrides.adminName !== undefined ? overrides.adminName : adminName;

    // Enforce SINGLE Email Rule: unify admin credentials email and social contacts email
    if (overrides.adminEmail !== undefined) {
      nextSocialLinks = { ...nextSocialLinks, email: overrides.adminEmail };
    } else if (overrides.socialLinks !== undefined && overrides.socialLinks.email !== undefined) {
      nextEmail = overrides.socialLinks.email;
    } else {
      nextSocialLinks = { ...nextSocialLinks, email: nextEmail };
    }

    // Enforce SINGLE Instagram Rule: unify all instagram handles to single account
    const unifiedInstagram = nextSocialLinks.instagram || 'https://www.instagram.com/annyremix_org';
    const cleanIgUser = getIgUsername(unifiedInstagram);
    nextSocialLinks = {
      ...nextSocialLinks,
      instagram: unifiedInstagram,
      instagramUsername: cleanIgUser,
      instagramRemix: unifiedInstagram,
      instagramRemixUsername: cleanIgUser,
      facebook: unifiedInstagram
    };

    // Immediately update local React state to keep inputs responsive
    if (overrides.tracks !== undefined) setTracks(nextTracks);
    if (overrides.videos !== undefined) setVideos(nextVideos);
    if (overrides.gallery !== undefined) setGallery(nextGallery);
    if (overrides.events !== undefined) setEvents(nextEvents);
    if (overrides.bookings !== undefined) setBookings(nextBookings);
    setSocialLinks(nextSocialLinks);
    if (overrides.artistInfo !== undefined) setArtistInfo(nextArtistInfo);
    if (overrides.heroContent !== undefined) setHeroContent(nextHeroContent);
    setAdminEmail(nextEmail);
    if (overrides.adminPass !== undefined) setAdminPass(nextPass);
    if (overrides.adminName !== undefined) setAdminName(nextName);

    const client = getSupabaseClient();
    if (!client) {
      console.warn('Supabase not configured. Saved in local state only.');
      return;
    }

    const payload = {
      id: 'global',
      bio: nextArtistInfo.bio,
      phone: nextSocialLinks.whatsapp,
      email: nextEmail,
      instagram: unifiedInstagram,
      youtube: nextSocialLinks.youtube,
      
      tracks: nextTracks,
      videos: nextVideos,
      gallery: nextGallery,
      events: nextEvents,
      bookings: nextBookings,
      social_links: nextSocialLinks,
      artist_info: nextArtistInfo,
      hero_content: nextHeroContent,
      admin_credentials: { email: nextEmail, pass: nextPass, name: nextName },
      updated_at: new Date().toISOString()
    };

    try {
      const { data: existingData } = await client
        .from('site_content')
        .select('id')
        .eq('id', 'global')
        .maybeSingle();

      let error;
      if (existingData) {
        const result = await client
          .from('site_content')
          .update(payload)
          .eq('id', 'global');
        error = result.error;
      } else {
        const result = await client
          .from('site_content')
          .insert(payload);
        error = result.error;
      }
        
      if (error) {
        console.error('Supabase write error:', error.message);
      } else {
        console.log('Database state synchronized successfully to Supabase.');
      }
    } catch (err) {
      console.error('Error synchronizing payload with Supabase:', err);
    }
  };

  // Pre-load and sync with Supabase and listen to live Realtime changes
  useEffect(() => {
    const client = getSupabaseClient();
    
    async function loadData() {
      if (!client) {
        console.log("Supabase is not configured yet. Running in fallback/demo mode.");
        setTracks(defaultTracks);
        setVideos(defaultVideos);
        setGallery(defaultGallery);
        setEvents(defaultEvents);
        setBookings([]);
        setSocialLinks(defaultSocialLinks);
        setArtistInfo(defaultArtistInfo);
        setHeroContent(defaultHeroContent);
        setAdminEmail('annyshinde43@gmail.com');
        setAdminPass('Anny@5374');
        setAdminName('Anny');
        setIsDbReady(true);
        return;
      }

      try {
        console.log("Fetching latest live portfolio data from Supabase...");
        const { data, error } = await client
          .from('site_content')
          .select('*')
          .eq('id', 'global')
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (data) {
          console.log("Latest site content fetched from Supabase successfully:", data);
          if (data.tracks) setTracks(data.tracks);
          if (data.videos) setVideos(data.videos);
          if (data.gallery) setGallery(data.gallery);
          if (data.events) setEvents(data.events);
          if (data.bookings) setBookings(data.bookings);
          
          // Enforce SINGLE Email and SINGLE Instagram layout rules upon retrieval
          const rawEmail = data.email || (data.social_links && data.social_links.email) || 'annyshinde43@gmail.com';
          const rawInstagram = data.instagram || (data.social_links && data.social_links.instagram) || 'https://www.instagram.com/annyremix_org';
          const rawIgUsername = getIgUsername(rawInstagram);
          
          setSocialLinks({
            ...(data.social_links || defaultSocialLinks),
            email: rawEmail,
            instagram: rawInstagram,
            instagramUsername: rawIgUsername,
            instagramRemix: rawInstagram,
            instagramRemixUsername: rawIgUsername,
            facebook: rawInstagram
          });

          setArtistInfo({
            ...defaultArtistInfo,
            bio: data.bio || defaultArtistInfo.bio,
            ...(data.artist_info || {})
          });

          if (data.hero_content) setHeroContent(data.hero_content);

          setAdminEmail(rawEmail);
          if (data.admin_credentials) {
            setAdminPass(data.admin_credentials.pass || 'Anny@5374');
            setAdminName(data.admin_credentials.name || 'Anny');
          }
        } else {
          // If the profile doesn't exist, seed initial row
          console.log("No existing content found matching 'id = global'. Seeding layout defaults to Supabase...");
          const seedPayload = {
            id: 'global',
            bio: defaultArtistInfo.bio,
            phone: defaultSocialLinks.whatsapp,
            email: defaultSocialLinks.email,
            instagram: defaultSocialLinks.instagram,
            youtube: defaultSocialLinks.youtube,
            tracks: defaultTracks,
            videos: defaultVideos,
            gallery: defaultGallery,
            events: defaultEvents,
            bookings: [],
            social_links: defaultSocialLinks,
            artist_info: defaultArtistInfo,
            hero_content: defaultHeroContent,
            admin_credentials: { email: 'annyshinde43@gmail.com', pass: 'Anny@5374', name: 'Anny' },
            updated_at: new Date().toISOString()
          };

          const { error: seedErr } = await client
            .from('site_content')
            .insert(seedPayload);

          if (seedErr) {
            console.error("Could not write initialization seed rows:", seedErr.message);
          } else {
            console.log("Successfully seeded default portfolio coordinates to site_content.");
          }
        }
      } catch (err) {
        console.warn("Could not retrieve cloud data from Supabase directly. Operating from memory fallbacks:", err);
      } finally {
        setIsDbReady(true);
      }
    }

    loadData();

    // Setup secure Realtime Subscription to postgres_changes so all mobile & PC browser clients remain synced
    if (client) {
      console.log("Setting up Supabase Realtime subscription on 'site_content' table...");
      const channel = client
        .channel('site_content_changes_channel')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'site_content',
            filter: 'id=eq.global'
          },
          async (payload) => {
            console.log('Live postgres_changes event received. Re-fetching latest site_content row to update states reliably', payload);
            try {
              const { data, error } = await client
                .from('site_content')
                .select('*')
                .eq('id', 'global')
                .maybeSingle();

              if (!error && data) {
                console.log("Realtime updated row loaded successfully:", data);
                if (data.tracks) setTracks(data.tracks);
                if (data.videos) setVideos(data.videos);
                if (data.gallery) setGallery(data.gallery);
                if (data.events) setEvents(data.events);
                if (data.bookings) setBookings(data.bookings);

                const rawEmail = data.email || (data.social_links && data.social_links.email) || 'annyshinde43@gmail.com';
                const rawInstagram = data.instagram || (data.social_links && data.social_links.instagram) || 'https://www.instagram.com/annyremix_org';
                const rawIgUsername = getIgUsername(rawInstagram);

                setSocialLinks({
                  ...(data.social_links || defaultSocialLinks),
                  email: rawEmail,
                  instagram: rawInstagram,
                  instagramUsername: rawIgUsername,
                  instagramRemix: rawInstagram,
                  instagramRemixUsername: rawIgUsername,
                  facebook: rawInstagram
                });

                setArtistInfo({
                  ...defaultArtistInfo,
                  bio: data.bio || defaultArtistInfo.bio,
                  ...(data.artist_info || {})
                });

                if (data.hero_content) setHeroContent(data.hero_content);

                setAdminEmail(rawEmail);
                if (data.admin_credentials) {
                  setAdminPass(data.admin_credentials.pass || 'Anny@5374');
                  setAdminName(data.admin_credentials.name || 'Anny');
                }
              }
            } catch (err) {
              console.error("Error fetching latest row in realtime change event handler:", err);
            }
          }
        )
        .subscribe((status) => {
          console.log(`Supabase Realtime subscription status changed: ${status}`);
        });

      return () => {
        client.removeChannel(channel);
      };
    }
  }, []);

  // CRUD Actions
  const addTrack = async (trackData: Omit<Track, 'id' | 'plays'> & { audioFile?: File }) => {
    let audioUrl = trackData.audioUrl;
    if (trackData.audioFile) {
      audioUrl = await uploadFileToCloud(trackData.audioFile);
    }
    const newTrack: Track = {
      id: Date.now().toString(),
      title: trackData.title,
      category: trackData.category,
      year: trackData.year,
      audioUrl,
      spotifyUrl: trackData.spotifyUrl || '',
      youtubeUrl: trackData.youtubeUrl || '',
      plays: Math.floor(Math.random() * 500) + 100
    };
    const updated = [newTrack, ...tracks];
    await syncStateToCloud({ tracks: updated });
  };

  const deleteTrack = async (id: string) => {
    const updated = tracks.filter(t => t.id !== id);
    await syncStateToCloud({ tracks: updated });
  };

  const addVideo = async (videoData: Omit<Video, 'id' | 'views' | 'date' | 'thumbnailUrl'> & { videoFile?: File }) => {
    let videoUrl = videoData.url;
    let thumbnailUrl = '';

    if (videoData.videoFile) {
      videoUrl = await uploadFileToCloud(videoData.videoFile);
      if (videoUrl.includes('supabase.co')) {
        thumbnailUrl = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400';
      } else if (videoUrl.includes('res.cloudinary.com')) {
        thumbnailUrl = videoUrl.replace(/\.[^/.]+$/, '.jpg');
      } else {
        thumbnailUrl = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400';
      }
    } else {
      const ytId = getYoutubeId(videoData.url);
      thumbnailUrl = ytId 
        ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
        : 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400';
    }

    const newVideo: Video = {
      id: Date.now().toString(),
      title: videoData.title,
      url: videoUrl,
      type: videoData.type,
      thumbnailUrl,
      views: Math.floor(Math.random() * 1000) + 50,
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newVideo, ...videos];
    await syncStateToCloud({ videos: updated });
  };

  const deleteVideo = async (id: string) => {
    const updated = videos.filter(v => v.id !== id);
    await syncStateToCloud({ videos: updated });
  };

  const addGalleryImage = async (imgData: Omit<GalleryImage, 'id' | 'date'> & { file?: File }) => {
    let imageUrl = imgData.imageUrl;
    if (imgData.file) {
      imageUrl = await uploadFileToCloud(imgData.file);
    }
    const newImg: GalleryImage = {
      id: Date.now().toString(),
      title: imgData.title,
      category: imgData.category,
      imageUrl,
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newImg, ...gallery];
    await syncStateToCloud({ gallery: updated });
  };

  const deleteGalleryImage = async (id: string) => {
    const updated = gallery.filter(g => g.id !== id);
    await syncStateToCloud({ gallery: updated });
  };

  const addEvent = async (eventData: Omit<EventItem, 'id'>) => {
    const newEvent: EventItem = {
      id: Date.now().toString(),
      ...eventData
    };
    const updated = [newEvent, ...events];
    await syncStateToCloud({ events: updated });
  };

  const deleteEvent = async (id: string) => {
    const updated = events.filter(e => e.id !== id);
    await syncStateToCloud({ events: updated });
  };

  const addBooking = async (bData: Omit<Booking, 'id' | 'status' | 'timestamp'>): Promise<Booking> => {
    const newB: Booking = {
      id: Date.now().toString(),
      ...bData,
      status: 'Pending',
      timestamp: new Date().toLocaleString()
    };
    const updated = [newB, ...bookings];
    await syncStateToCloud({ bookings: updated });
    return newB;
  };

  const updateBookingStatus = async (id: string, status: Booking['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    await syncStateToCloud({ bookings: updated });
  };

  const replyToBooking = async (id: string, message: string) => {
    const updated = bookings.map(b => b.id === id ? {
      ...b,
      replyMessage: message,
      replyTimestamp: new Date().toLocaleString()
    } : b);
    await syncStateToCloud({ bookings: updated });
  };

  const deleteBooking = async (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    await syncStateToCloud({ bookings: updated });
  };

  const updateSocialLinks = async (links: SocialLinks) => {
    await syncStateToCloud({ socialLinks: links });
  };

  const updateArtistInfo = async (info: ArtistInfo) => {
    await syncStateToCloud({ artistInfo: info });
  };

  const updateHeroContent = async (content: HeroContent) => {
    await syncStateToCloud({ heroContent: content });
  };

  const updateAdminCredentials = async (email: string, pass: string, name: string) => {
    await syncStateToCloud({ adminEmail: email, adminPass: pass, adminName: name });
  };

  return (
    <DataContext.Provider value={{
      tracks,
      videos,
      gallery,
      events,
      testimonials,
      bookings,
      socialLinks,
      artistInfo,
      heroContent,
      adminEmail,
      adminPass,
      adminName,
      isDbReady,
      addTrack,
      deleteTrack,
      addVideo,
      deleteVideo,
      addGalleryImage,
      deleteGalleryImage,
      addEvent,
      deleteEvent,
      addBooking,
      updateBookingStatus,
      replyToBooking,
      deleteBooking,
      updateSocialLinks,
      updateArtistInfo,
      updateHeroContent,
      updateAdminCredentials
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used inside a DataProvider');
  return context;
};

