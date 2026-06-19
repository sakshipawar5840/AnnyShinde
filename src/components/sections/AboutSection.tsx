import React from 'react';
import { useData } from '../../context/DataContext';
import { Award, Music, CheckCircle2, Star } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { artistInfo } = useData();

  return (
    <section id="about" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative Blur Circle */}
      <div className="absolute bottom-1/4 left-10 w-80 h-80 rounded-full bg-brand-purple/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Panel & Visual Frame */}
          <div className="lg:col-span-5 relative group">
            {/* Pulsating colorful frame border */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-pink opacity-50 blur-lg group-hover:opacity-70 transition-all duration-500" />
            
            <div className="relative rounded-2xl overflow-hidden glass-panel shrink-0 border border-white/10 shadow-2xl aspect-[4/5]">
              <img
                src={artistInfo.profileImg || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=800'}
                alt={artistInfo.name}
                className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Overlapping small stats card */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel border border-white/10 rounded-xl p-4 flex items-center justify-between shadow-xl">
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide">Elite Performer</h4>
                  <p className="text-2xs font-mono text-brand-purple">Acoustics & Orchestras</p>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Core Biography Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Miniature Title Accent */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-px bg-brand-indigo" />
              <span className="font-mono text-2xs uppercase tracking-widest text-brand-pink font-semibold">
                Artist Spotlight
              </span>
            </div>

            {/* Main title */}
            <h2 className="font-serif italic font-semibold text-3xl sm:text-4xl tracking-tight leading-tight text-white mb-6 uppercase">
              Meet{' '}
              <span className="font-sans not-italic font-black bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent block sm:inline">
                AnnySMusic
              </span>
            </h2>

            {/* Paragraph block */}
            <p className="text-slate-300 font-sans text-sm sm:text-base leading-relaxed mb-8 select-text">
              {artistInfo.bio || 'AnnySMusic is an award-winning modern music artist, performer, and composer. Merging soulful acoustic harmonies with glowing electric pulses, she has performed over 500+ private weddings, corporate experiences, and cultural elite festivals.'}
            </p>

            {/* Categories of expertise */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                'Elegant Symphony Weddings',
                'Live Festivals & Concerts',
                'Modern Fusion Vocals',
                'Corporate Elite Galas'
              ].map((expertise, i) => (
                <div key={i} className="flex items-center gap-3 py-1">
                  <CheckCircle2 className="w-5 h-5 text-brand-indigo shrink-0" />
                  <span className="font-display font-medium text-xs sm:text-sm text-slate-200">
                    {expertise}
                  </span>
                </div>
              ))}
            </div>

            {/* Achievements Stats Bento Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Events Performed', count: artistInfo.eventsPerformed || 500 },
                { label: 'Happy Clients', count: artistInfo.happyClients || 450 },
                { label: 'Years Active', count: artistInfo.yearsExperience || 8 },
                { label: 'Cities Covered', count: artistInfo.citiesCovered || 40 }
              ].map((stat, i) => (
                <div
                  key={i}
                  className="glass-panel border border-white/5 rounded-xl p-4 text-center hover:border-brand-indigo/30 hover:scale-102 transition-all duration-300 shadow-xl"
                >
                  <p className="font-display text-2xl sm:text-3xl font-black text-white bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent">
                    {stat.count}+
                  </p>
                  <p className="font-mono text-4xs uppercase tracking-widest text-[#a855f7] mt-1 shrink-0">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
