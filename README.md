# 🎵 AnnySMusic

An elegant, premium, full-performance single-page web application and administrative backoffice built for **AnnySMusic**—specializing in live high-end wedding performances, acoustic spot sessions, and luxury celebrations.

This application includes a gorgeous public landing page paired with a robust administrative dashboard powered by a synchronized offline-first local cache system (IndexedDB/State synchronization) to update event coordinates, gallery photos, concert reels, and booking inquiries seamlessly.

---

## ✨ Features Breakdown

### 🌟 Public Showcase Header & Page
- **Clean Aesthetic Branding**: Complete custom brand design without generic logo frames, focusing strictly on high-end typography and premium slate/dark modes.
- **Hero Spotlight**: Dynamic tagline, customized greetings, custom performance counts, and interactive CTA triggers ("Watch Reels", "Inquire Booking").
- **Interactive Audio & Video**: 16:9 standard YouTube concert showcases and mobile vertical reel showcases with inline players.
- **Immersive Gallery**: Dynamic categorizations of live performances, acoustic trials, and behind-the-scenes memories.
- **Upcoming Events & Gigs Tracker**: Public scheduler showing venues, locations, calendar dates, and direct ticketing/rsvp triggers.
- **Client Testimonials & Feedback Carousel**: Highlights real stories from weddings, elite corporate performances, and festivals.
- **Live Booking Console**: Form capturing detailed client inquiries (date, venue, budget, guest limits, performance category).
- **Floating Interactive WhatsApp Widget**: Fast primary support line to establish immediate booking contact.

### 🛡️ Secure Administrative Backoffice
- **Custom Admin Authorization**: Dedicated secure portal using robust passkeys.
- **Overview Stat Analytics**: Dynamic counters summarizing total booked pipeline, pending inquiries, verified videos, live events, and overall client reaches.
- **Upcoming Gigs Planner**: Full CRUD controls to add, delete, and coordinate public performance schedules.
- **Media Gallery Coordinator**: Upload and catalog images with fast classifications (Stage vs. BTS).
- **Video & Reels Curator**: Coordinate video indexes to instantly push new performances onto the live site.
- **Booking Management Engine**: Filter, review, mark as contacted, view budgets, and immediately trigger replies.
- **Contact & Social Coordinates**: Centralized settings panel to update WhatsApp contact lines and Instagram/YouTube profiles with live testing toggles!

---

## 🛠️ Tech Stack & Key Libraries

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) for high-fidelity type safety.
- **Build Tool**: [Vite](https://vite.dev/) for high-speed local development and optimized static bundling.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) for a sleek premium layout, modern off-whites, and glowing neon glass panels.
- **Animation**: [Framer Motion](https://motion.dev/) (`motion/react`) for highly organic micro-animations, staggered lists, and interactive hover feedback.
- **Icons**: [Lucide React](https://lucide.dev/) for precise responsive SVG iconography.
- **State & Sync**: Integrated local db cache pattern for reliable data synchronization.

---

## 🚀 Getting Started locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### 1. Install Dependencies
Navigate into the workspace and run:
```bash
npm install
```

### 2. Launch Development Server
Boot the web preview on the default terminal:
```bash
npm run dev
```
The app will resolve to standard runtime configurations, binding to the main local server port.

### 3. Production Build
Prepare optimized, tree-shrunk assets ready for secure deployment in clouds and CDNs:
```bash
npm run build
```

---

## 🔑 Administrative Verification Setup
For administrative credential validations, refer to the local database init modules or access the internal console parameters configuration under `/src/context/DataContext.tsx`. 

*Enjoy the premium live experience of **AnnySMusic**!*
