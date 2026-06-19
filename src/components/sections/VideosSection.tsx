import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Video } from '../../types';
import { Play, Eye, Calendar, X, Youtube, Award, Video as VideoIcon, Instagram, Sparkles } from 'lucide-react';

export const VideosSection: React.FC = () => {
  const { videos, socialLinks } = useData();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showAll, setShowAll] = useState(false);

  // Parse URLs cleanly to secure embedded link versions
  const getEmbedUrl = (url: string) => {
    try {
      // YouTube Embed link parser
      if (url.includes('youtube.com/watch') || url.includes('youtu.be') || url.includes('youtube.com/embed') || url.includes('youtube.com/shorts')) {
        let videoId = '';
        if (url.includes('watch?v=')) {
          videoId = url.split('watch?v=')[1].split('&')[0];
        } else if (url.includes('youtu.be/')) {
          videoId = url.split('youtu.be/')[1].split('?')[0];
        } else if (url.includes('shorts/')) {
          videoId = url.split('shorts/')[1].split('?')[0];
        } else if (url.includes('embed/')) {
          videoId = url.split('embed/')[1].split('?')[0];
        }
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      }
      // Instagram Reels parser / generic external player
      if (url.includes('instagram.com/reel')) {
        let cleanUrl = url.split('?')[0];
        if (!cleanUrl.endsWith('/')) cleanUrl += '/';
        return `${cleanUrl}embed/captioned/`;
      }
      return url;
    } catch (e) {
      return url;
    }
  };

  // Check if target address hosts a raw file versus an iframe provider
  const isDirectVideoFile = (url: string): boolean => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return (
      lower.includes('cloudinary.com') ||
      lower.endsWith('.mp4') ||
      lower.endsWith('.mov') ||
      lower.endsWith('.m4v') ||
      lower.endsWith('.webm') ||
      (!lower.includes('youtube.com') && !lower.includes('youtu.be') && !lower.includes('instagram.com'))
    );
  };

  // Divide records into Reels/Shorts (vertical 9:16) vs standard Performance Videos (landscape 16:9)
  const portraitMedia = videos.filter(v => v.type === 'Reel' || v.type === 'Short');
  const landscapeMedia = videos.filter(v => v.type === 'Video');

  // Limit initially to 6 items total if not expanded
  const displayedLandscape = showAll ? landscapeMedia : landscapeMedia.slice(0, 6);

  return (
    <section id="videos" className="relative py-24 bg-[#08080a] overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 left-0 w-[350px] h-[350px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-purple/10 border border-white/5 text-brand-pink font-mono text-[10px] sm:text-xs uppercase tracking-widest font-bold">
              <Sparkles className="w-3.5 h-3.5 text-brand-pink animate-pulse" />
              Performances Highlights
            </div>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-6xl text-white tracking-tight uppercase leading-none">
            VIDEOS &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007A] via-[#A855F7] to-[#00D4FF] text-glow font-black">
              REELS
            </span>
          </h2>
          <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Watch high-definition videos of Anny's live concerts, acoustic piano spotlights, and viral music reels.
          </p>

          {/* Connect on Instagram Dual Cards */}
          <div className="mt-14 text-center">
            <span className="font-mono text-3xs sm:text-2xs tracking-widest font-black text-[#A855F7] uppercase block mb-6">
              CONNECT WITH ANNY SHINDE ON INSTAGRAM
            </span>

            <div className="max-w-md mx-auto mb-10 w-full">
              {/* Single Official Anny Remix Instagram Card */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-5 rounded-2xl bg-[#09090c] border border-white/5 hover:border-brand-purple/20 transition-all duration-300 shadow-lg group gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#3b82f6] via-[#a855f7] to-[#ec4899] flex items-center justify-center text-white p-0.5 shadow-md shrink-0">
                    <div className="w-full h-full bg-[#0d091a] rounded-full flex items-center justify-center">
                      <Instagram className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <h4 className="font-sans font-bold text-sm tracking-wide text-white uppercase group-hover:text-brand-purple transition-colors">
                      Official Instagram
                    </h4>
                    <p className="font-mono text-xs text-zinc-400 mt-0.5">
                      @{socialLinks.instagramUsername || 'annyremix_org'}
                    </p>
                  </div>
                </div>
                <a
                  href={socialLinks.instagram || 'https://www.instagram.com/annyremix_org'}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#A855F7]/40 bg-[#A855F7]/5 hover:bg-[#A855F7] text-white hover:text-white px-4 py-2 rounded-xl text-3xs font-mono font-bold tracking-widest uppercase transition-all duration-300 hover:scale-105 shrink-0 text-center"
                >
                  Follow
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION A: Instagram Reels & Shorts vertical 9:16 section (Horizontal Scrolling Snap Bar list) */}
        {portraitMedia.length > 0 && (
          <div className="mb-16">
            <h3 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wider mb-6 flex items-center gap-2.5">
              <span className="w-2.5 h-4.5 rounded bg-brand-purple" />
              Instagram Reels & Shorts
            </h3>
            
            {/* Custom Snap scrollable row */}
            <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 snap-inline scrollbar-none sm:scrollbar-thin scrollbar-thumb-white/5 -mx-6 px-6 touch-pan-x pr-4">
              {portraitMedia.map((reel) => (
                <div
                  key={reel.id}
                  onClick={() => setSelectedVideo(reel)}
                  className="snap-item shrink-0 w-[220px] sm:w-[calc(50%-12px)] md:w-[260px] lg:w-[280px] h-[380px] sm:h-[450px] md:h-[480px] lg:h-[500px] rounded-2xl relative overflow-hidden glass-panel border border-white/5 scroll-my-2 shadow-xl cursor-pointer group transition-all duration-300 hover:border-brand-purple/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] scale-100 hover:scale-[1.02]"
                >
                  {/* Thumbnail Cover image */}
                  <img
                    src={reel.thumbnailUrl}
                    alt={reel.title}
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Card Gradients */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050510] via-[#050510]/50 to-transparent z-10" />

                  {/* Icon Visual overlay play */}
                  <div className="absolute inset-0 flex items-center justify-center z-10 opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-brand-purple/95 flex items-center justify-center text-white scale-90 group-hover:scale-110 shadow-lg glow-purple transition-all duration-300">
                      <Play className="w-6 h-6 fill-white" />
                    </div>
                  </div>

                  {/* Reel details positioned bottom-left */}
                  <div className="absolute bottom-5 left-5 right-5 z-20 text-left pointer-events-none">
                    <span className="font-mono text-4xs uppercase tracking-widest text-brand-purple font-bold bg-brand-purple/10 border border-brand-purple/30 px-2 py-0.5 rounded-full inline-block mb-3">
                      {reel.type}
                    </span>
                    <h4 className="font-display font-bold text-sm text-white line-clamp-2 leading-snug">
                      {reel.title}
                    </h4>
                    <p className="font-mono text-4xs text-slate-400 mt-2 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {(reel.views / 1000).toFixed(0)}K plays
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION B: 16:9 Landscape concert videos Grid with search display */}
        <div>
          <h3 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wider mb-8 flex items-center gap-2.5">
            <span className="w-2.5 h-4.5 rounded bg-brand-indigo" />
            Concert Clips & Live Gigs
          </h3>

          {displayedLandscape.length === 0 ? (
            <div className="text-center py-10">
              <p className="font-mono text-xs text-slate-500">No performance clips registered yet.</p>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-full">
                {displayedLandscape.map((vid) => (
                  <div
                    key={vid.id}
                    onClick={() => setSelectedVideo(vid)}
                    className="group w-full max-w-full rounded-xl overflow-hidden glass-panel border border-white/5 shadow-xl cursor-pointer hover:border-brand-indigo/30 scale-100 hover:scale-102 transition-all duration-300 relative mx-auto"
                  >
                    {/* Media container */}
                    <div className="relative aspect-video overflow-hidden bg-black flex items-center justify-center">
                      <img
                        src={vid.thumbnailUrl}
                        alt={vid.title}
                        className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 transition-all duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />

                      {/* Display Play sign on hover */}
                      <div className="absolute w-12 h-12 rounded-full bg-brand-indigo/90 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 shadow-lg glow-blue transition-all duration-300">
                        <Play className="w-5 h-5 fill-white" />
                      </div>

                      {/* Video clip badge */}
                      <span className="absolute bottom-3 right-3 px-3 py-1 bg-[#050505]/80 backdrop-blur border border-white/5 text-3xs font-mono font-medium rounded-full text-brand-purple">
                        {vid.type}
                      </span>
                    </div>

                    {/* Metadata brief */}
                    <div className="p-5 text-left">
                      <h4 className="font-display font-bold text-sm text-white group-hover:text-brand-indigo line-clamp-1 leading-snug transition-colors">
                        {vid.title}
                      </h4>
                      <div className="flex justify-between items-center text-4xs font-mono text-slate-500 mt-3 uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-slate-600" />
                          {vid.views.toLocaleString()} views
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-600" />
                          {vid.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View all Videos expander trigger CTA */}
              {landscapeMedia.length > 6 && (
                <div className="text-center mt-12 mb-4">
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="btn-secondary py-3 px-8 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    <VideoIcon className="w-4 h-4 text-brand-indigo shrink-0" />
                    {showAll ? 'Collapse Catalog' : 'View All Performances'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fullscreen Video Play overlay Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
            {/* Click backdrop to exit */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedVideo(null)} />

            {/* Modal Box */}
            <div className={`relative bg-[#09090c] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 w-full ${
              selectedVideo.type === 'Video' ? 'max-w-4xl aspect-video' : 'max-w-xs h-[85vh]'
            }`}>
              {/* Header inside popup */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
                <h4 className="font-display font-semibold text-xs text-white max-w-sm sm:max-w-xl truncate py-1.5 px-3.5 rounded-full bg-black/75 border border-white/5 backdrop-blur">
                  {selectedVideo.title}
                </h4>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="w-8 h-8 rounded-full bg-black/80 border border-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-black transition-colors"
                  aria-label="Close video player"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

               {/* Main video player stream */}
              {isDirectVideoFile(selectedVideo.url) ? (
                <div className="absolute inset-0 pt-16 pb-4 px-4 flex items-center justify-center bg-black">
                  <video
                    src={selectedVideo.url}
                    controls
                    autoPlay
                    playsInline
                    controlsList="nodownload"
                    className="w-full h-full max-h-full object-contain rounded-lg"
                    style={{ WebkitOverflowScrolling: 'touch' }}
                  />
                </div>
              ) : (
                <iframe
                  title={selectedVideo.title}
                  src={getEmbedUrl(selectedVideo.url)}
                  className="w-full h-full border-0 absolute inset-0 pt-16 pb-4"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
