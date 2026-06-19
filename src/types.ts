export interface Track {
  id: string;
  title: string;
  category: 'Single' | 'Album' | 'Mix';
  year: string;
  audioUrl: string; // Base64 or external link
  spotifyUrl?: string;
  youtubeUrl?: string;
  plays: number;
}

export interface Video {
  id: string;
  title: string;
  url: string; // YouTube/YouTube Shorts URL
  type: 'Video' | 'Short' | 'Reel';
  thumbnailUrl: string;
  views: number;
  date: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Stage' | 'Studio' | 'BTS';
  imageUrl: string; // Base64 or URL
  date: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  date: string;
  venue: string;
  budget: string;
  message: string;
  status: 'Pending' | 'Approved' | 'Completed' | 'Cancelled' | 'Contacted' | 'Confirmed';
  replyMessage?: string;
  replyTimestamp?: string;
  timestamp: string;
}

export interface SocialLinks {
  whatsapp: string;
  instagram: string;
  instagramUsername: string;
  youtube: string;
  facebook: string;
  email: string;
  instagramRemix?: string;
  instagramRemixUsername?: string;
}

export interface AdminProfile {
  name: string;
  email: string;
  passwordHash: string; // Stored hashed/encrypted
}

export interface ArtistInfo {
  name: string;
  title: string;
  bio: string;
  profileImg: string;
  eventsPerformed: number;
  happyClients: number;
  yearsExperience: number;
  citiesCovered: number;
}

export interface HeroContent {
  heading: string;
  subheading: string;
  videoUrl?: string;
  backgroundImg?: string;
}
