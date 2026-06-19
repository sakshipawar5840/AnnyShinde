import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { isSupabaseConfigured } from '../lib/supabase';
import { Booking, Track, Video, GalleryImage, EventItem, SocialLinks, ArtistInfo, HeroContent } from '../types';
import {
  LayoutDashboard, Music, Video as VideoIcon, Calendar, Image as ImageIcon,
  MessageSquare, User, Share2, LogOut, Plus, Trash2, Edit3, Eye, CalendarClock,
  Check, Save, Send, AlertCircle, RefreshCw, Upload, EyeOff, ShieldAlert, BadgeInfo, X, MessageCircle,
  Settings, BookOpen, PhoneCall, Sparkles
} from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const data = useData(); // Destructured inline in context actions
  const {
    tracks, videos, gallery, events, bookings, socialLinks, artistInfo, heroContent,
    adminEmail, adminPass, adminName, isDbReady,
    addTrack, deleteTrack, addVideo, deleteVideo, addGalleryImage, deleteGalleryImage,
    addEvent, deleteEvent, updateBookingStatus, replyToBooking, deleteBooking,
    updateSocialLinks, updateArtistInfo, updateHeroContent, updateAdminCredentials
  } = data;

  // Tabs states
  const [activeTab, setActiveTab] = useState<'overview' | 'hero-section' | 'events' | 'gallery' | 'videos' | 'about-artist' | 'bookings' | 'contact-settings' | 'profile'>('overview');

  // Input states helpers
  const [successToast, setSuccessToast] = useState('');
  const [errorToast, setErrorToast] = useState('');

  // 1. Hero & Bio states
  const [heroHeading, setHeroHeading] = useState(heroContent.heading || '');
  const [heroSubheading, setHeroSubheading] = useState(heroContent.subheading || '');
  const [heroBg, setHeroBg] = useState(heroContent.backgroundImg || '');
  const [bioText, setBioText] = useState(artistInfo.bio || '');
  const [eventsPerformed, setEventsPerformed] = useState(artistInfo.eventsPerformed || 500);
  const [happyClients, setHappyClients] = useState(artistInfo.happyClients || 450);
  const [yearsExp, setYearsExp] = useState(artistInfo.yearsExperience || 8);
  const [citiesCov, setCitiesCov] = useState(artistInfo.citiesCovered || 40);

  // 2. Music states
  const [songTitle, setSongTitle] = useState('');
  const [songCategory, setSongCategory] = useState<'Single' | 'Album' | 'Mix'>('Single');
  const [songYear, setSongYear] = useState('2026');
  const [songUrl, setSongUrl] = useState('');
  const [selectedAudioFile, setSelectedAudioFile] = useState<File | null>(null);

  // 3. Videos states
  const [vTitle, setVTitle] = useState('');
  const [vUrl, setVUrl] = useState('');
  const [vType, setVType] = useState<'Video' | 'Short' | 'Reel'>('Video');
  const [realtimeYtThumbnail, setRealtimeYtThumbnail] = useState('');
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);

  const handleVideoFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedVideoFile(file);
      setVUrl(file.name);
      setRealtimeYtThumbnail('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400');
    }
  };

  // 4. Events states
  const [eTitle, setETitle] = useState('');
  const [eDate, setEDate] = useState('');
  const [eTime, setETime] = useState('19:00');
  const [eVenue, setEVenue] = useState('');
  const [eLocation, setELocation] = useState('');

  // 5. Gallery states
  const [gTitle, setGTitle] = useState('');
  const [gCategory, setGCategory] = useState<'Stage' | 'Studio' | 'BTS'>('Stage');
  const [selectedImgFile, setSelectedImgFile] = useState<File | null>(null);
  const [gUrlInput, setGUrlInput] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadPreview, setUploadPreview] = useState('');
  const [isDragActive, setIsDragActive] = useState(false);

  // 6. Bookings Reply state
  const [replyTarget, setReplyTarget] = useState<Booking | null>(null);
  const [replyMsgText, setReplyMsgText] = useState('');

  // 7. Socials coordinates
  const [socWhatsapp, setSocWhatsapp] = useState(socialLinks.whatsapp || '');
  const [socInstagram, setSocInstagram] = useState(socialLinks.instagram || '');
  const [socIgUsername, setSocIgUsername] = useState(socialLinks.instagramUsername || '');
  const [socYoutube, setSocYoutube] = useState(socialLinks.youtube || '');
  const [socFacebook, setSocFacebook] = useState(socialLinks.facebook || '');
  const [socEmail, setSocEmail] = useState(socialLinks.email || '');
  const [socInstagramRemix, setSocInstagramRemix] = useState(socialLinks.instagramRemix || socialLinks.facebook || '');
  const [socInstagramRemixUsername, setSocInstagramRemixUsername] = useState(socialLinks.instagramRemixUsername || 'annyremix_org');

  // 8. Profile state settings
  const [profName, setProfName] = useState(adminName || '');
  const [profEmail, setProfEmail] = useState(adminEmail || '');
  const [currentSecretPass, setCurrentSecretPass] = useState('');
  const [newSecretPass, setNewSecretPass] = useState('');
  const [confirmNewPass, setConfirmNewPass] = useState('');
  const [showPassFields, setShowPassFields] = useState(false);

  // Synchronize state when context data finishes loading or is updated
  useEffect(() => {
    if (isDbReady) {
      setHeroHeading(heroContent.heading || '');
      setHeroSubheading(heroContent.subheading || '');
      setHeroBg(heroContent.backgroundImg || '');
      setBioText(artistInfo.bio || '');
      setEventsPerformed(artistInfo.eventsPerformed || 500);
      setHappyClients(artistInfo.happyClients || 450);
      setYearsExp(artistInfo.yearsExperience || 8);
      setCitiesCov(artistInfo.citiesCovered || 40);
      
      setSocWhatsapp(socialLinks.whatsapp || '');
      setSocInstagram(socialLinks.instagram || '');
      setSocIgUsername(socialLinks.instagramUsername || '');
      setSocYoutube(socialLinks.youtube || '');
      setSocFacebook(socialLinks.facebook || '');
      setSocEmail(socialLinks.email || '');
      setSocInstagramRemix(socialLinks.instagramRemix || socialLinks.facebook || '');
      setSocInstagramRemixUsername(socialLinks.instagramRemixUsername || 'annyremix_org');
      
      setProfName(adminName || '');
      setProfEmail(adminEmail || '');
    }
  }, [
    isDbReady,
    heroContent.heading,
    heroContent.subheading,
    heroContent.backgroundImg,
    artistInfo.bio,
    artistInfo.eventsPerformed,
    artistInfo.happyClients,
    artistInfo.yearsExperience,
    artistInfo.citiesCovered,
    socialLinks.whatsapp,
    socialLinks.instagram,
    socialLinks.instagramUsername,
    socialLinks.youtube,
    socialLinks.facebook,
    socialLinks.email,
    socialLinks.instagramRemix,
    socialLinks.instagramRemixUsername,
    adminName,
    adminEmail
  ]);

  // Helper trigger notifications
  const triggerToast = (msg: string, hasError = false) => {
    if (hasError) {
      setErrorToast(msg);
      setTimeout(() => setErrorToast(''), 3000);
    } else {
      setSuccessToast(msg);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Automated YouTube Video ID parser for instant UI thumbnail reviews
  const handleYtUrlChange = (val: string) => {
    setVUrl(val);
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = val.match(regExp);
    if (match && match[2].length === 11) {
      setRealtimeYtThumbnail(`https://img.youtube.com/vi/${match[2]}/mqdefault.jpg`);
    } else {
      setRealtimeYtThumbnail('');
    }
  };

  // Form submits actions
  const handleSaveHeroSection = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateHeroContent({
        heading: heroHeading,
        subheading: heroSubheading,
        backgroundImg: heroBg
      });
      triggerToast('Hero Section updated successfully!');
    } catch {
      triggerToast('Failed to update Hero Section.', true);
    }
  };

  const handleSaveAboutArtist = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateArtistInfo({
        name: artistInfo.name,
        title: artistInfo.title,
        bio: bioText,
        profileImg: artistInfo.profileImg,
        eventsPerformed,
        happyClients,
        yearsExperience: yearsExp,
        citiesCovered: citiesCov
      });
      triggerToast('Artist Biography details updated!');
    } catch {
      triggerToast('Failed to update details.', true);
    }
  };

  // Browse file audio trigger
  const handleAudioFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        alert("Audio file size must be less than 10MB to maintain local database storage.");
        return;
      }
      setSelectedAudioFile(file);
    }
  };

  const handleAddTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!songTitle) return;
    try {
      await addTrack({
        title: songTitle,
        category: songCategory,
        year: songYear,
        audioUrl: songUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        audioFile: selectedAudioFile || undefined
      });
      setSongTitle('');
      setSelectedAudioFile(null);
      setSongUrl('');
      triggerToast('Track registered to playlist successfully!');
    } catch {
      triggerToast('Failed to upload track.', true);
    }
  };

  const handleAddVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vTitle || !vUrl) return;
    setIsUploading(true);
    setUploadProgress(15);
    const progressTimer = setInterval(() => {
      setUploadProgress(p => p < 90 ? p + 8 : p);
    }, 400);

    try {
      await addVideo({
        title: vTitle,
        url: vUrl,
        type: vType,
        videoFile: selectedVideoFile || undefined
      });
      setVTitle('');
      setVUrl('');
      setSelectedVideoFile(null);
      setRealtimeYtThumbnail('');
      triggerToast('Video logged and synced successfully!');
    } catch (err: any) {
      console.error(err);
      triggerToast('Failed to save and upload video.', true);
    } finally {
      clearInterval(progressTimer);
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Image browsing selector drag & drop mock
  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 8 * 1024 * 1024) {
        alert("Photos must be under 8MB to support high IndexedDB transfer rates.");
        return;
      }
      setSelectedImgFile(file);
      const url = URL.createObjectURL(file);
      setUploadPreview(url);
    }
  };

  const handleAddGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle && !selectedImgFile && !gUrlInput) return;
    
    setIsUploading(true);
    setUploadProgress(10);
    
    // Simulate high-speed progress uploading state
    const timer = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 30;
      });
    }, 200);

    setTimeout(async () => {
      try {
        await addGalleryImage({
          title: gTitle || `Stage Shot ${Date.now()}`,
          category: gCategory,
          imageUrl: gUrlInput || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=600',
          file: selectedImgFile || undefined
        });
        setGTitle('');
        setSelectedImgFile(null);
        setGUrlInput('');
        setUploadPreview('');
        setIsUploading(false);
        setUploadProgress(0);
        triggerToast('Upload details saved successfully!');
      } catch {
        setIsUploading(false);
        triggerToast('Failed to save picture.', true);
      }
    }, 800);
  };

  const handleAddEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eTitle || !eDate || !eVenue || !eLocation) return;
    try {
      await addEvent({
        title: eTitle,
        date: eDate,
        time: eTime,
        venue: eVenue,
        location: eLocation
      });
      setETitle('');
      setEDate('');
      setEVenue('');
      setELocation('');
      triggerToast('Live gig schedule logged!');
    } catch {
      triggerToast('Event saving failed.', true);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyTarget || !replyMsgText) return;
    try {
      await replyToBooking(replyTarget.id, replyMsgText);
      triggerToast(`Simulated reply dispatched targeting: ${replyTarget.email}`);
      setReplyTarget(null);
      setReplyMsgText('');
    } catch {
      triggerToast('Reply failed.', true);
    }
  };

  const handleSaveSocialLinks = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSocialLinks({
        whatsapp: socWhatsapp,
        instagram: socInstagram,
        instagramUsername: '', // auto-derived in DataContext
        youtube: socYoutube,
        facebook: socInstagram,
        email: socEmail,
        instagramRemix: socInstagram,
        instagramRemixUsername: '' // auto-derived in DataContext
      });
      // Synchronize credential login email to ensure single email coordinates globally
      await updateAdminCredentials(socEmail, adminPass, adminName);
      triggerToast('Social coordinates updated!');
    } catch {
      triggerToast('Failed to save links settings.', true);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profName || !adminEmail) return;

    if (currentSecretPass) {
      if (currentSecretPass !== adminPass) {
        triggerToast('Current password does not match.', true);
        return;
      }
      if (newSecretPass !== confirmNewPass) {
        triggerToast('New password confirmation mismatch.', true);
        return;
      }
      try {
        await updateAdminCredentials(adminEmail, newSecretPass, profName);
        setCurrentSecretPass('');
        setNewSecretPass('');
        setConfirmNewPass('');
        triggerToast('Profile credentials and password updated!');
      } catch {
        triggerToast('Failed updating passkeys.', true);
      }
    } else {
      try {
        await updateAdminCredentials(adminEmail, adminPass, profName);
        triggerToast('Profile credentials updated!');
      } catch {
        triggerToast('Error updating profile.', true);
      }
    }
  };

  // Connection Link Validators checkers
  const testWhatsAppLink = () => {
    const dummyText = encodeURIComponent("Quick test message from AnnySMusic administrative validator!");
    window.open(`https://wa.me/91${socWhatsapp}?text=${dummyText}`, '_blank');
  };

  const testInstagramLink = () => {
    window.open(socInstagram || 'https://instagram.com/', '_blank');
  };

  const testYoutubeLink = () => {
    window.open(socYoutube || 'https://youtube.com/', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-zinc-100 flex flex-col md:flex-row select-text relative">
      
      {/* Toast Alert Indicators */}
      {successToast && (
        <div className="fixed top-24 right-6 z-50 p-4 rounded-xl border border-emerald-500/10 bg-emerald-950/20 text-emerald-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2 shadow-2xl backdrop-blur animate-in slide-in-from-right-4 duration-300">
          <Check className="w-4 h-4 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}
      {errorToast && (
        <div className="fixed top-24 right-6 z-50 p-4 rounded-xl border border-red-500/10 bg-red-950/20 text-red-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2 shadow-2xl backdrop-blur animate-in slide-in-from-right-4 duration-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorToast}</span>
        </div>
      )}

      {/* DASHBOARD SIDEBAR PANEL (SIMPLIFIED & PREMIUMIZED) */}
      <aside className="w-full md:w-64 bg-[#111111] border-r border-[#1A1A1A] p-6 flex flex-col justify-between shrink-0 select-none">
        <div>
          {/* Logo brand label - AnnySMusic Only */}
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#1A1A1A]">
            <div className="w-9 h-9 rounded-xl bg-[#1A1A1A] border border-[#222] flex items-center justify-center shadow-md">
              <Sparkles className="w-4.5 h-4.5 text-[#8B5CF6]" />
            </div>
            <div>
              <span className="font-display font-black text-lg tracking-wider text-white uppercase block">AnnySMusic</span>
              <span className="font-mono text-5xs tracking-widest text-[#8B5CF6] block uppercase font-bold">Admin Portal</span>
            </div>
          </div>

          {/* Database Sync Active state badge */}
          <div className="mb-6 p-2 rounded-xl bg-[#10B981]/5 border border-[#10B981]/15 flex items-center justify-between">
            <span className="font-mono text-5xs uppercase tracking-widest text-zinc-500 font-bold">Encrypted DB Cloud</span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-5xs text-emerald-400 font-semibold uppercase">Online</span>
            </div>
          </div>

          {/* Main tabs links */}
          <nav className="space-y-1">
            {[
              { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'hero-section', label: 'Hero Section', icon: Sparkles },
              { id: 'events', label: 'Events', icon: Calendar },
              { id: 'gallery', label: 'Gallery', icon: ImageIcon },
              { id: 'videos', label: 'Videos & Reels', icon: VideoIcon },
              { id: 'about-artist', label: 'About Artist', icon: BookOpen },
              { id: 'bookings', label: 'Bookings', icon: MessageSquare },
              { id: 'contact-settings', label: 'Contact & Socials', icon: PhoneCall },
              { id: 'profile', label: 'Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full py-2 px-3 rounded-lg font-sans text-xs font-semibold tracking-wide text-left flex items-center gap-3 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#1A1A1A] border-l-2 border-[#8B5CF6] text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-[#1A1A1A]/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 transition-colors ${activeTab === tab.id ? 'text-[#8B5CF6]' : 'text-zinc-500'}`} />
                  {tab.label}
                  {tab.id === 'bookings' && bookings.filter(b => b.status === 'Pending').length > 0 && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Exit link block */}
        <div className="pt-6 border-t border-[#1A1A1A] mt-6">
          <p className="text-4xs text-zinc-500 font-mono mb-2 truncate">Operator: {adminName}</p>
          <button
            onClick={onLogout}
            className="w-full py-2 rounded-lg text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 cursor-pointer bg-red-950/10 border border-red-900/10 hover:bg-red-900/20 text-red-400 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 text-red-400" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN MODULE CONTENT VIEWPORT */}
      <main className="flex-1 p-6 md:p-10 select-text overflow-y-auto max-h-screen">
        
        {/* TAB 1: OVERVIEW INDEX DESK */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div>
              <h1 className="font-sans font-bold text-2xl text-white">
                Dashboard Overview
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                A simple, real-time insight into your platform bookings, media files, and active records.
              </p>
            </div>

            {/* Supabase Status Check and Configuration Guide Panel */}
            <div className="bg-[#1A1A1A] border border-zinc-800 rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isSupabaseConfigured() ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse'}`} />
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      Supabase Cloud Sync Engine
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono leading-none ${isSupabaseConfigured() ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                        {isSupabaseConfigured() ? 'Connected' : 'Sandboxed / Demo Mode'}
                      </span>
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      {isSupabaseConfigured() 
                        ? "Realtime PostgreSQL sync is fully online. State changes are broadcasted securely to all visitor sessions."
                        : "Supabase keys are missing in your deployment environments. Data changes will operate in standard sandboxed mockup state."
                      }
                    </p>
                  </div>
                </div>

                {!isSupabaseConfigured() && (
                  <button
                    onClick={() => {
                      alert("Configure these environment variables in your settings:\n- VITE_SUPABASE_URL\n- VITE_SUPABASE_ANON_KEY");
                    }}
                    className="px-4 py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 text-amber-400 text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
                  >
                    Setup Guide
                  </button>
                )}
              </div>

              {!isSupabaseConfigured() && (
                <div className="mt-5 pt-5 border-t border-zinc-800/60 space-y-4">
                  <p className="text-xs text-zinc-300 font-medium">To enable durable persistent storage & instantly synced cross-device capabilities:</p>
                  <div className="bg-zinc-950 p-4 rounded-lg font-mono text-[11px] text-zinc-400 space-y-2 select-all leading-relaxed overflow-x-auto">
                    <p className="text-zinc-500">-- 1. Run this SQL in your Supabase SQL Editor to create the table:</p>
                    <p className="text-purple-400">CREATE TABLE <span className="text-white">site_content</span> (</p>
                    <p className="pl-4">id text PRIMARY KEY default 'global',</p>
                    <p className="pl-4">bio text,</p>
                    <p className="pl-4">phone text,</p>
                    <p className="pl-4">email text,</p>
                    <p className="pl-4">instagram text,</p>
                    <p className="pl-4">youtube text,</p>
                    <p className="pl-4">tracks jsonb,</p>
                    <p className="pl-4">videos jsonb,</p>
                    <p className="pl-4">gallery jsonb,</p>
                    <p className="pl-4">events jsonb,</p>
                    <p className="pl-4">bookings jsonb,</p>
                    <p className="pl-4">social_links jsonb,</p>
                    <p className="pl-4">artist_info jsonb,</p>
                    <p className="pl-4">hero_content jsonb,</p>
                    <p className="pl-4 font-bold text-purple-400">admin_credentials jsonb,</p>
                    <p className="pl-4 text-emerald-400">updated_at timestamptz DEFAULT now()</p>
                    <p className="text-purple-400">);</p>
                    <p className="text-purple-400">ALTER TABLE <span className="text-white">site_content</span> REPLICA IDENTITY FULL;</p>
                    <p className="text-zinc-500">-- Enable Realtime for postgres_changes updates on table:</p>
                    <p className="text-emerald-400">ALTER PUBLICATION supabase_realtime ADD TABLE site_content;</p>
                  </div>

                  <div className="bg-zinc-950 p-4 rounded-lg font-mono text-[11px] text-zinc-400 space-y-2 select-all leading-relaxed overflow-x-auto">
                    <p className="text-zinc-500">-- 2. Create a public Storage Bucket named 'media' in Supabase Storage with upload security policies allowed for public anonymous write or broad select reads.</p>
                  </div>

                  <div className="text-xs text-zinc-400">
                    Once the table and bucket are configured, supply your <span className="font-mono text-zinc-300 font-bold">VITE_SUPABASE_URL</span> and <span className="font-mono text-zinc-300 font-bold">VITE_SUPABASE_ANON_KEY</span> variables. The system will automatically detect configuration, provision default rows if empty, and sync instantly in real-time across all mobile and PC screens without reloading!
                  </div>
                </div>
              )}
            </div>

            {/* Metric modern cards using #1A1A1A */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
              {[
                { label: 'Total Bookings', count: bookings.length, icon: CalendarClock, color: 'text-[#8B5CF6]' },
                { label: 'Total Gallery Photos', count: gallery.length, icon: ImageIcon, color: 'text-[#8B5CF6]' },
                { label: 'Total Videos', count: videos.length, icon: VideoIcon, color: 'text-[#8B5CF6]' },
                { label: 'Pending Requests', count: bookings.filter(b => b.status === 'Pending').length, icon: MessageCircle, color: 'text-amber-500' }
              ].map((m, idx) => {
                const Icon = m.icon;
                return (
                  <div key={idx} className="bg-[#1A1A1A] border border-zinc-800 rounded-xl p-6 shadow-sm hover:translate-y-[-2px] transition-all duration-200">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{m.label}</span>
                      <Icon className={`w-5 h-5 ${m.color}`} />
                    </div>
                    <p className="text-3xl font-bold text-white">
                      {m.count}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Recent Booking Ledger preview */}
            <div className="bg-[#1A1A1A] border border-zinc-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-white mb-4">
                Recent Inquiries Preview
              </h3>
              {bookings.length === 0 ? (
                <p className="text-zinc-500 font-sans text-xs py-3">No active pending slot logs recorded.</p>
              ) : (
                <div className="divide-y divide-zinc-800">
                  {bookings.slice(0, 4).map((b) => (
                    <div key={b.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-text">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-white">{b.name}</h4>
                          <span className={`px-2 py-0.5 rounded text-5xs font-mono font-bold uppercase ${
                            b.status === 'Pending' ? 'text-amber-400 bg-amber-400/5 border border-amber-400/10' :
                            b.status === 'Contacted' ? 'bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20' :
                            'text-zinc-400 bg-zinc-800'
                          }`}>
                            {b.status}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400">
                          {b.eventType} • {b.date} • {b.phone}
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('bookings')}
                        className="self-start sm:self-auto px-4 py-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-all shadow-sm"
                      >
                        Manage Booking
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* DISCRETIZED HERO SECTION EDIT TAB */}
        {activeTab === 'hero-section' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h1 className="font-sans font-bold text-2xl text-white">
                Hero Section Settings
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Customize the welcome headline, subtext, and splash photo on the homepage landing.
              </p>
            </div>

            <form onSubmit={handleSaveHeroSection} className="space-y-6 max-w-2xl select-text">
              <div className="bg-[#1A1A1A] border border-zinc-800 p-6 rounded-xl space-y-4 shadow-sm">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    Hero Main Headline Heading
                  </label>
                  <input
                    type="text"
                    value={heroHeading}
                    onChange={(e) => setHeroHeading(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    Hero Subheading Info Text
                  </label>
                  <textarea
                    rows={2}
                    value={heroSubheading}
                    onChange={(e) => setHeroSubheading(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    Background Cover Image URL
                  </label>
                  <input
                    type="text"
                    value={heroBg}
                    onChange={(e) => setHeroBg(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-6 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wide transition-all shadow-sm"
                >
                  Save Hero Section
                </button>
              </div>
            </form>
          </div>
        )}

        {/* DISCRETIZED ABOUT ARTIST EDIT TAB */}
        {activeTab === 'about-artist' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h1 className="font-sans font-bold text-2xl text-white">
                About Artist Settings
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Update the biography narrative, career indicators, and counters.
              </p>
            </div>

            <form onSubmit={handleSaveAboutArtist} className="space-y-6 max-w-2xl select-text">
              <div className="bg-[#1A1A1A] border border-zinc-800 p-6 rounded-xl space-y-4 shadow-sm">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    Artist Biography Narrative Text
                  </label>
                  <textarea
                    rows={4}
                    value={bioText}
                    onChange={(e) => setBioText(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-[#8B5CF6] transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-2">
                      Gigs Performed
                    </label>
                    <input
                      type="number"
                      value={eventsPerformed}
                      onChange={(e) => setEventsPerformed(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-2">
                      Happy Clients
                    </label>
                    <input
                      type="number"
                      value={happyClients}
                      onChange={(e) => setHappyClients(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-2">
                      Years Experience
                    </label>
                    <input
                      type="number"
                      value={yearsExp}
                      onChange={(e) => setYearsExp(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-2">
                      Cities Covered
                    </label>
                    <input
                      type="number"
                      value={citiesCov}
                      onChange={(e) => setCitiesCov(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-6 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wide transition-all shadow-sm"
                >
                  Save About Settings
                </button>
              </div>
            </form>
          </div>
        )}



        {/* TAB 4: VIDEOS & REELS CRUD */}
        {activeTab === 'videos' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="border-b border-white/5 pb-4">
              <h1 className="font-display font-black text-2xl text-white uppercase tracking-wider">
                Video Clips & Reels Manager
              </h1>
              <p className="text-3xs font-mono text-brand-blue uppercase tracking-widest mt-1">
                Add YouTube videos/shorts or beautiful vertical portrait Reels (9:16 aspect ratio)
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Add form */}
              <div className="lg:col-span-5">
                <form onSubmit={handleAddVideoSubmit} className="glass-panel border border-white/5 p-6 rounded-2xl space-y-4">
                  <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-300 pb-2 border-b border-white/5">
                    Log New Video Asset
                  </h3>

                  <div>
                    <label className="block font-mono text-4xs uppercase tracking-widest text-[#00D4FF] mb-2 font-bold">
                      Clip / Video Caption Title *
                    </label>
                    <input
                      type="text"
                      value={vTitle}
                      onChange={(e) => setVTitle(e.target.value)}
                      placeholder="e.g. Wedding Acoustic Highlights"
                      required
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[#00D4FF] text-4xs uppercase tracking-widest mb-2 font-bold select-none">
                      YouTube / Reel URL * OR Choose Video File
                    </label>
                    <input
                      type="text"
                      value={vUrl}
                      onChange={(e) => handleYtUrlChange(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      required={!selectedVideoFile}
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue mb-2"
                    />
                    <div className="flex flex-col gap-1 border border-white/5 bg-white/2 rounded-lg p-2.5">
                      <span className="font-sans text-5xs text-slate-400 font-medium pb-1 select-none">Or perform high-fidelity direct MP4/MOV video upload:</span>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoFileSelect}
                        className="text-4xs text-slate-400 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-5xs file:font-mono file:bg-brand-blue/20 file:text-brand-blue cursor-pointer"
                      />
                      {selectedVideoFile && (
                        <p className="text-emerald-400 font-mono text-5xs mt-1">✓ Ready: {(selectedVideoFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                      Asset Frame Type
                    </label>
                    <select
                      value={vType}
                      onChange={(e) => setVType(e.target.value as any)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-xs text-slate-300 cursor-pointer"
                    >
                      <option value="Video">16:9 Standard YouTube / Concert Video</option>
                      <option value="Short">9:16 Portrait YouTube Short</option>
                      <option value="Reel">9:16 Portrait Instagram Reel</option>
                    </select>
                  </div>

                  {/* Realtime automatic thumbnail preview */}
                  {realtimeYtThumbnail && (
                    <div className="p-3 border border-white/5 rounded-xl bg-black">
                      <span className="font-mono text-5xs text-slate-500 uppercase tracking-widest block mb-2">Automated Thumbnail Preview</span>
                      <img
                        src={realtimeYtThumbnail}
                        alt="Yt Thumbnail Preview"
                        className="w-full aspect-video object-cover rounded-lg"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-premium w-full py-3 text-xs uppercase tracking-wide font-bold"
                  >
                    Log Video Asset
                  </button>
                </form>
              </div>

              {/* Videos list */}
              <div className="lg:col-span-7">
                <div className="glass-panel border border-white/5 rounded-2xl p-6">
                  <h3 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                    Logged Media Assets ({videos.length})
                  </h3>

                  {videos.length === 0 ? (
                    <p className="text-slate-500 font-mono text-3xs py-3 text-center">No video highlights registered.</p>
                  ) : (
                    <div className="divide-y divide-white/5 space-y-3 pt-2">
                      {videos.map((vid) => (
                        <div key={vid.id} className="pt-3 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={vid.thumbnailUrl}
                              alt="thumbnail"
                              className="w-12 h-8 rounded object-cover"
                            />
                            <div>
                              <h4 className="font-display font-semibold text-xs text-white truncate leading-tight">{vid.title}</h4>
                              <p className="font-mono text-4xs text-slate-500 mt-1 uppercase">
                                {vid.type} • {vid.date}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => deleteVideo(vid.id)}
                            className="p-1 px-2 border border-red-500/10 text-red-400 hover:bg-red-500/10 hover:border-red-500/25 rounded-md cursor-pointer transition-colors shrink-0"
                            aria-label="Delete video"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: EVENTS COORDINATES CRUD */}
        {activeTab === 'events' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="border-b border-white/5 pb-4">
              <h1 className="font-display font-black text-2xl text-white uppercase tracking-wider">
                Gig Schedules & Tour Dates
              </h1>
              <p className="text-3xs font-mono text-brand-blue uppercase tracking-widest mt-1">
                Pinpoint dates, map locations, and schedule showtimes
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form */}
              <div className="lg:col-span-5">
                <form onSubmit={handleAddEventSubmit} className="glass-panel border border-white/5 p-6 rounded-2xl space-y-4">
                  <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-300 pb-2 border-b border-white/5">
                    Log Gig Coordinates
                  </h3>

                  <div>
                    <label className="block font-mono text-[#00D4FF] text-4xs uppercase tracking-widest mb-2 font-bold">
                      Performance / Concert Title *
                    </label>
                    <input
                      type="text"
                      value={eTitle}
                      onChange={(e) => setETitle(e.target.value)}
                      placeholder="e.g. Udaipur Palace Concert"
                      required
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[#00D4FF] text-4xs uppercase tracking-widest mb-2 font-bold">
                        Target Date *
                      </label>
                      <input
                        type="date"
                        value={eDate}
                        onChange={(e) => setEDate(e.target.value)}
                        required
                        className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-xs text-slate-300"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                        Set Showtime
                      </label>
                      <input
                        type="time"
                        value={eTime}
                        onChange={(e) => setETime(e.target.value)}
                        className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-xs text-slate-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[#00D4FF] text-4xs uppercase tracking-widest mb-2 font-bold">
                      Venue Name Description *
                    </label>
                    <input
                      type="text"
                      value={eVenue}
                      onChange={(e) => setEVenue(e.target.value)}
                      placeholder="e.g. Symphony Palace Dome"
                      required
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[#00D4FF] text-4xs uppercase tracking-widest mb-2 font-bold">
                      Location Venue (City, State) *
                    </label>
                    <input
                      type="text"
                      value={eLocation}
                      onChange={(e) => setELocation(e.target.value)}
                      placeholder="e.g. Mumbai, MH"
                      required
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-premium w-full py-3 text-xs uppercase tracking-wide font-bold"
                  >
                    Add Event Schedule
                  </button>
                </form>
              </div>

              {/* Event schedules list */}
              <div className="lg:col-span-7">
                <div className="glass-panel border border-white/5 rounded-2xl p-6">
                  <h3 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                    Schedules List ({events.length})
                  </h3>

                  {events.length === 0 ? (
                    <p className="text-slate-500 font-mono text-3xs py-3 text-center">No gig schedules calculated.</p>
                  ) : (
                    <div className="divide-y divide-white/5 space-y-3 pt-2">
                      {events.map((e) => (
                        <div key={e.id} className="pt-3 flex items-center justify-between gap-4">
                          <div>
                            <h4 className="font-display font-semibold text-xs text-white leading-tight">{e.title}</h4>
                            <p className="font-mono text-4xs text-slate-500 mt-1 uppercase">
                              {e.venue} • {e.date} {e.time} • {e.location}
                            </p>
                          </div>
                          <button
                            onClick={() => deleteEvent(e.id)}
                            className="p-1 px-2 border border-red-500/10 text-red-400 hover:bg-red-500/10 hover:border-red-500/25 rounded-md cursor-pointer transition-colors shrink-0"
                            aria-label="Delete event"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PHOTOS GALLERY CRUD WITH BROWSERS */}
        {activeTab === 'gallery' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="border-b border-white/5 pb-4">
              <h1 className="font-display font-black text-2xl text-white uppercase tracking-wider">
                Photo Gallery Desk & Uploads
              </h1>
              <p className="text-3xs font-mono text-brand-blue uppercase tracking-widest mt-1">
                Upload concert stage images and Behind the Scenes shots
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form Upload */}
              <div className="lg:col-span-5">
                <form onSubmit={handleAddGallerySubmit} className="glass-panel border border-white/5 p-6 rounded-2xl space-y-4">
                  <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-300 pb-2 border-b border-white/5">
                    Drag-and-Drop Image Ingestion
                  </h3>

                  {isUploading && (
                    <div className="p-4 rounded-xl border border-brand-blue/20 bg-brand-blue/5 space-y-2 select-none">
                      <span className="font-mono text-4xs text-brand-blue uppercase tracking-widest font-bold flex items-center gap-2">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Uploading to database... ({uploadProgress}%)
                      </span>
                      <div className="w-full h-1 bg-white/5 rounded overflow-hidden">
                        <div className="h-full bg-brand-blue transition-all" style={{ width: `${uploadProgress}%` }} />
                      </div>
                    </div>
                  )}

                  {/* High speed drop zones */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragActive(true);
                    }}
                    onDragLeave={() => setIsDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragActive(false);
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        const file = e.dataTransfer.files[0];
                        if (file.size > 8 * 1024 * 1024) {
                          alert("Photos must be under 8MB to support high IndexedDB transfer rates.");
                          return;
                        }
                        setSelectedImgFile(file);
                        const url = URL.createObjectURL(file);
                        setUploadPreview(url);
                      }
                    }}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all bg-black/40 relative duration-300 ${
                      isDragActive ? 'border-brand-blue bg-brand-blue/10 scale-[1.02]' : 'border-white/10 hover:border-brand-blue/40'
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileSelect}
                      className="hidden"
                      id="imageSelectorBtn"
                    />
                    <label htmlFor="imageSelectorBtn" className="cursor-pointer block">
                      {uploadPreview ? (
                        <div className="space-y-2">
                          <img
                            src={uploadPreview}
                            alt="Ingest Preview"
                            className="max-h-24 mx-auto object-cover rounded-lg border border-white/5"
                          />
                          <span className="text-5xs font-mono text-emerald-400 block uppercase font-bold">Image Loaded! Click to swap</span>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                          <span className="text-2xs text-slate-300 font-bold block">
                            {isDragActive ? 'Drop Photo Here Now!' : 'Drag Photo Here or click "Browse"'}
                          </span>
                          <span className="text-4xs text-slate-600 block mt-1">Files under 8MB (Stage, Studio, BTS)</span>
                        </div>
                      )}
                    </label>
                  </div>

                  <div>
                    <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                      Caption Description Target
                    </label>
                    <input
                      type="text"
                      value={gTitle}
                      onChange={(e) => setGTitle(e.target.value)}
                      placeholder="e.g. Sound Check in Udaipur"
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                      Album Category Tag
                    </label>
                    <select
                      value={gCategory}
                      onChange={(e) => setGCategory(e.target.value as any)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-xs text-slate-300 cursor-pointer"
                    >
                      <option value="Stage">Stage Performance shots</option>
                      <option value="Studio">Studio production files</option>
                      <option value="BTS">Behind The Scenes (BTS)</option>
                    </select>
                  </div>

                  <div>
                    <p className="text-4xs text-slate-500 font-mono text-center">OR</p>
                  </div>

                  <div>
                    <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                      Direct Photo web URL link
                    </label>
                    <input
                      type="text"
                      value={gUrlInput}
                      onChange={(e) => setGUrlInput(e.target.value)}
                      placeholder="https://images.unsplash.com/photo..."
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isUploading}
                    className="btn-premium w-full py-3.5 text-xs font-bold uppercase tracking-wide"
                  >
                    Ingest Photography Asset
                  </button>
                </form>
              </div>

              {/* Gallery List layout */}
              <div className="lg:col-span-7">
                <div className="glass-panel border border-white/5 rounded-2xl p-6 max-h-[500px] overflow-y-auto">
                  <h3 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                    Photography Grid Registry ({gallery.length})
                  </h3>

                  {gallery.length === 0 ? (
                    <p className="text-slate-500 font-mono text-3xs py-3 text-center">No images registered.</p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {gallery.map((img) => (
                        <div key={img.id} className="relative group rounded-lg overflow-hidden border border-white/5 select-none bg-black">
                          <img
                            src={img.imageUrl}
                            alt="preview"
                            className="w-full aspect-[4/3] object-cover"
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                              onClick={() => deleteGalleryImage(img.id)}
                              className="p-1.5 bg-red-950 text-red-500 border border-red-900 rounded hover:bg-red-900 hover:text-white cursor-pointer transition-colors"
                              title="Delete Image"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: BOOKINGS LEDGERS INDEX */}
        {activeTab === 'bookings' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-sans font-bold text-2xl text-white">
                  Booking Inquiries Ledger
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  Manage coming performance bookings and reply directly on WhatsApp.
                </p>
              </div>
            </div>

            {/* List Bookings ledger */}
            {bookings.length === 0 ? (
              <div className="bg-[#1A1A1A] border border-zinc-800 rounded-xl p-8 text-center text-zinc-400 font-sans text-xs">
                No bookings logged in the system currently.
              </div>
            ) : (
              <div className="bg-[#1A1A1A] border border-zinc-800 rounded-xl overflow-hidden shadow-sm">
                
                {/* Desktop View Table */}
                <div className="hidden md:block overflow-x-auto select-text">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 bg-zinc-900/50">
                        <th className="p-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Customer Name</th>
                        <th className="p-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Phone Number</th>
                        <th className="p-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Event Type</th>
                        <th className="p-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Status</th>
                        <th className="p-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                      {bookings.map((book) => {
                        const getWhatsAppUrl = (phoneStr: string) => {
                          let cleanPhone = phoneStr.replace(/\D/g, '');
                          if (cleanPhone.length === 10) {
                            cleanPhone = '91' + cleanPhone;
                          }
                          return `https://wa.me/${cleanPhone}`;
                        };

                        return (
                          <tr key={book.id} className="hover:bg-zinc-900/30 transition-colors">
                            <td className="p-4">
                              <p className="font-bold text-sm text-white">{book.name}</p>
                              <p className="text-xs text-zinc-400 mt-0.5">{book.date}</p>
                              {book.venue && <p className="text-5xs text-zinc-500 font-mono mt-0.5 uppercase">Venue: {book.venue}</p>}
                              {book.message && <p className="text-xs text-zinc-400 mt-1 max-w-xs italic">"{book.message}"</p>}
                            </td>
                            <td className="p-4">
                              <span className="font-mono text-xs text-white bg-zinc-900 p-1 rounded border border-zinc-800">{book.phone}</span>
                            </td>
                            <td className="p-4 text-xs text-zinc-300 font-semibold uppercase tracking-wider">
                              {book.eventType}
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-0.5 rounded text-5xs font-mono font-bold uppercase tracking-wider ${
                                book.status === 'Pending' ? 'text-amber-400 bg-amber-400/5 border border-amber-400/10' :
                                book.status === 'Contacted' ? 'text-[#8B5CF6] bg-[#8B5CF6]/5 border border-[#8B5CF6]/10' :
                                book.status === 'Confirmed' ? 'text-[#10B981] bg-[#10B981]/5 border border-[#10B981]/10' :
                                'text-zinc-400 bg-white/5 border border-white/5'
                              }`}>
                                {book.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <a
                                  href={getWhatsAppUrl(book.phone)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bg-[#10B981] hover:bg-[#059669] text-white px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-all shadow-sm cursor-pointer"
                                  title="Chat on WhatsApp"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  Chat
                                </a>

                                {book.status === 'Pending' && (
                                  <button
                                    onClick={() => updateBookingStatus(book.id, 'Contacted')}
                                    className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                                  >
                                    Mark Contacted
                                  </button>
                                )}

                                {book.status !== 'Confirmed' && (
                                  <button
                                    onClick={() => updateBookingStatus(book.id, 'Confirmed')}
                                    className="bg-[#10B981] hover:bg-[#059669] text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                )}

                                <button
                                  onClick={() => {
                                    if (confirm("Are you sure you want to delete this booking entry permanently?")) {
                                      deleteBooking(book.id);
                                    }
                                  }}
                                  className="bg-[#EF4444] hover:bg-[#DC2626] text-white p-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                                  title="Delete booking"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile View List */}
                <div className="block md:hidden divide-y divide-zinc-800">
                  {bookings.map((book) => {
                    const getWhatsAppUrl = (phoneStr: string) => {
                      let cleanPhone = phoneStr.replace(/\D/g, '');
                      if (cleanPhone.length === 10) {
                        cleanPhone = '91' + cleanPhone;
                      }
                      return `https://wa.me/${cleanPhone}`;
                    };

                    return (
                      <div key={book.id} className="p-4 space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-bold text-sm text-white">{book.name}</h3>
                            <p className="text-xs text-zinc-400 mt-0.5">{book.date}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-5xs font-mono font-bold uppercase ${
                            book.status === 'Pending' ? 'text-amber-400 bg-amber-400/5' :
                            book.status === 'Contacted' ? 'bg-[#8B5CF6]/10 text-[#8B5CF6]' :
                            'bg-zinc-800 text-zinc-300'
                          }`}>
                            {book.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs text-zinc-400 font-mono">
                          <p>Phone: <span className="text-white select-all">{book.phone}</span></p>
                          <p>Event: <span className="text-zinc-300 uppercase">{book.eventType}</span></p>
                          {book.venue && <p className="col-span-2">Venue: <span className="text-zinc-300">{book.venue}</span></p>}
                        </div>

                        {book.message && (
                          <p className="text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg italic">
                            "{book.message}"
                          </p>
                        )}

                        <div className="flex flex-wrap gap-2 pt-1">
                          <a
                            href={getWhatsAppUrl(book.phone)}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-[#10B981] hover:bg-[#059669] text-white px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-all shadow-sm cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>

                          {book.status === 'Pending' && (
                            <button
                              onClick={() => updateBookingStatus(book.id, 'Contacted')}
                              className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-3 py-2 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                            >
                              Mark Contacted
                            </button>
                          )}

                          {book.status !== 'Confirmed' && (
                            <button
                              onClick={() => updateBookingStatus(book.id, 'Confirmed')}
                              className="bg-[#10B981] hover:bg-[#059669] text-white px-3 py-2 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                            >
                              Confirm
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this booking entry permanently?")) {
                                deleteBooking(book.id);
                              }
                            }}
                            className="bg-[#EF4444] hover:bg-[#DC2626] text-white p-2 rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}
            {replyTarget && (
              <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur flex items-center justify-center p-4 select-text">
                <div className="glass-panel border border-brand-blue/25 bg-[#0b0b0e] rounded-2xl p-6 sm:p-8 max-w-md w-full relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="flex justify-between items-center mb-6 pb-2 border-b border-white/5">
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                      Compose Mail Reply
                    </h3>
                    <button
                      onClick={() => setReplyTarget(null)}
                      className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleReplySubmit} className="space-y-4">
                    <div className="font-mono text-4xs text-slate-400 space-y-1">
                      <p>Recipient: <span className="text-white font-sans">{replyTarget.name}</span></p>
                      <p>Target Email: <span className="text-white font-sans">{replyTarget.email || 'None'}</span></p>
                    </div>

                    <div>
                      <label className="block font-mono text-4xs uppercase tracking-widest text-slate-400 mb-2 font-semibold">
                        Enter Response Message Text
                      </label>
                      <textarea
                        rows={4}
                        value={replyMsgText}
                        onChange={(e) => setReplyMsgText(e.target.value)}
                        placeholder="Compose email template quote prices, gig schedules details..."
                        required
                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-premium w-full py-3 text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Dispatch Response Mail
                    </button>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 8: SOCIAL LINKS & COMM SETTINGS WITH VERIFIERS */}
        {activeTab === 'contact-settings' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="border-b border-white/5 pb-4">
              <h1 className="font-display font-black text-2xl text-white uppercase tracking-wider">
                Contact & Social Settings
              </h1>
              <p className="text-3xs font-mono text-brand-blue uppercase tracking-widest mt-1">
                Edit WhatsApp Booking line, Instagram connections, and YouTube endpoints
              </p>
            </div>

            <form onSubmit={handleSaveSocialLinks} className="space-y-6 max-w-2xl select-text">
              <div className="glass-panel border border-white/5 p-6 rounded-2xl space-y-4">
                <h3 className="font-display font-semibold text-xs text-brand-pink uppercase tracking-wider flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-brand-pink" />
                  Administrative Social Settings
                </h3>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block font-mono text-4xs uppercase tracking-widest text-[#00D4FF] font-bold">
                      Owner/Manager WhatsApp Phone *
                    </label>
                    <button
                      type="button"
                      onClick={testWhatsAppLink}
                      className="px-2.5 py-0.5 rounded border border-emerald-500/10 bg-emerald-500/5 text-emerald-400 font-mono text-5xs uppercase tracking-widest font-bold hover:bg-emerald-500/10 cursor-pointer focus:outline-none shrink-0"
                    >
                      Test WhatsApp Line
                    </button>
                  </div>
                  <input
                    type="text"
                    value={socWhatsapp}
                    onChange={(e) => setSocWhatsapp(e.target.value)}
                    required
                    placeholder="Enter digits (e.g. 9518795374)"
                    className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder-slate-700"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block font-mono text-4xs uppercase tracking-widest text-[#00D4FF] font-bold">
                        Official Instagram Profile URL *
                      </label>
                      <button
                        type="button"
                        onClick={testInstagramLink}
                        className="px-2.5 py-0.5 rounded border border-brand-pink/10 bg-brand-pink/5 text-brand-pink font-mono text-5xs uppercase tracking-widest font-bold hover:bg-brand-pink/10 cursor-pointer focus:outline-none shrink-0"
                      >
                        Test Instagram Link
                      </button>
                    </div>
                    <input
                      type="text"
                      value={socInstagram}
                      onChange={(e) => setSocInstagram(e.target.value)}
                      required
                      placeholder="https://www.instagram.com/annyremix_org"
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white font-mono"
                    />
                    <p className="text-5xs font-mono text-slate-500 mt-1 uppercase tracking-wider">
                      This is the single official Instagram account used across the entire front-end and back-end.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block font-mono text-4xs uppercase tracking-widest text-slate-400 font-semibold">
                      Youtube Channel Link *
                    </label>
                    <button
                      type="button"
                      onClick={testYoutubeLink}
                      className="px-2.5 py-0.5 rounded border border-red-500/10 bg-red-500/5 text-red-500 font-mono text-5xs uppercase tracking-widest font-bold hover:bg-red-500/10 cursor-pointer focus:outline-none shrink-0"
                    >
                      Test YouTube Link
                    </button>
                  </div>
                  <input
                    type="text"
                    value={socYoutube}
                    onChange={(e) => setSocYoutube(e.target.value)}
                    required
                    placeholder="https://www.youtube.com/c/..."
                    className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-4xs uppercase tracking-widest text-[#00D4FF] mb-2 font-bold">
                    Official Unified Email Address *
                  </label>
                  <input
                    type="email"
                    value={socEmail}
                    onChange={(e) => setSocEmail(e.target.value)}
                    required
                    placeholder="annyshinde43@gmail.com"
                    className="w-full bg-gradient-to-tr from-black to-zinc-950 border border-brand-blue/30 rounded-lg px-4 py-3 text-xs text-white font-mono font-medium"
                  />
                  <p className="text-5xs font-mono text-slate-500 mt-1 uppercase tracking-wider">
                    The single primary email address used for contact details, notifications, and login credentials.
                  </p>
                </div>

              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="btn-premium px-10 py-3 text-xs uppercase tracking-widest font-black"
                >
                  <Save className="w-4.5 h-4.5" />
                  Save Social Contacts
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 9: ACCOUNT PROFILE & PASSWORD PASSWORD CHANGE COOLS */}
        {activeTab === 'profile' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="border-b border-white/5 pb-4">
              <h1 className="font-display font-black text-2xl text-white uppercase tracking-wider">
                Security Profile & Settings
              </h1>
              <p className="text-3xs font-mono text-brand-blue uppercase tracking-widest mt-1">
                Edit administrator name, register access email, or update passkeys safety codes
              </p>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-2xl select-text">
              <div className="glass-panel border border-white/5 p-6 rounded-2xl space-y-4">
                <h3 className="font-display font-semibold text-xs text-brand-purple uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                  <User className="w-4 h-4 text-brand-purple" />
                  Administrator Credentials
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-4xs uppercase tracking-widest text-slate-400 mb-2 font-semibold">
                      Administrator Display Name
                    </label>
                    <input
                      type="text"
                      value={profName}
                      onChange={(e) => setProfName(e.target.value)}
                      required
                      className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-slate-500 text-4xs uppercase tracking-widest mb-2 font-bold select-none">
                      Registered Login Email (Unified)
                    </label>
                    <div className="w-full bg-zinc-950/40 border border-white/5 rounded-lg px-4 py-3 text-xs text-slate-400 font-mono">
                      {profEmail}
                    </div>
                    <p className="text-5xs font-mono text-slate-500 mt-1 uppercase tracking-wider">
                      Change email coordinates from the main Contact Settings tab.
                    </p>
                  </div>
                </div>

                {/* Password modification form slider switcher */}
                <div className="pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowPassFields(!showPassFields)}
                    className="flex items-center gap-2 text-2xs font-mono text-brand-blue hover:text-white uppercase tracking-wider cursor-pointer font-bold focus:outline-none mb-4"
                  >
                    {showPassFields ? <EyeOff className="w-4.5 h-4.5 text-brand-blue" /> : <Edit3 className="w-4.5 h-4.5 text-brand-blue" />}
                    {showPassFields ? 'Collapse Password Change Forms' : 'Change Security Passkey'}
                  </button>

                  {showPassFields && (
                    <div className="space-y-4 pt-2 animate-in slide-in-from-top-2 duration-300">
                      <div>
                        <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                          Current Passkey Phrase *
                        </label>
                        <input
                          type="password"
                          value={currentSecretPass}
                          onChange={(e) => setCurrentSecretPass(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                            New Passkey Phrase
                          </label>
                          <input
                            type="password"
                            value={newSecretPass}
                            onChange={(e) => setNewSecretPass(e.target.value)}
                            placeholder="Min 6 characters"
                            className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-slate-400 text-4xs uppercase tracking-widest mb-2 font-semibold">
                            Confirm New Passkey
                          </label>
                          <input
                            type="password"
                            value={confirmNewPass}
                            onChange={(e) => setConfirmNewPass(e.target.value)}
                            placeholder="Repeat new passkey"
                            className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="btn-premium px-10 py-3 text-xs uppercase tracking-widest font-black"
                >
                  <Save className="w-4.5 h-4.5" />
                  Save Admin Identity
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

    </div>
  );
};
export default AdminDashboard;
