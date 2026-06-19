import React from 'react';
import { useData } from '../../context/DataContext';
import { Phone, Mail, Instagram, Youtube, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { socialLinks } = useData();

  const handleCallRedirect = () => {
    window.open(`tel:+91${socialLinks.whatsapp}`, '_self');
  };

  const handleInstagramRedirect = () => {
    window.open(socialLinks.instagram, '_blank');
  };

  const handleYoutubeRedirect = () => {
    window.open(socialLinks.youtube, '_blank');
  };

  return (
    <section id="contact" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background neon overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 select-text">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="w-8 h-px bg-brand-indigo" />
            <span className="font-mono text-2xs uppercase tracking-widest text-brand-purple font-semibold">
              Instant Gateways
            </span>
            <span className="w-8 h-px bg-brand-indigo" />
          </div>
          <h2 className="font-serif italic font-semibold text-3xl sm:text-4xl text-white uppercase">
            Let's Start a{' '}
            <span className="font-sans not-italic font-black bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>
        </div>

        {/* Dynamic Glass cards grid of connections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Option A: call now */}
          <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-brand-indigo/30 scale-100 hover:scale-[1.02] transition-all duration-300 shadow-xl text-center group flex flex-col justify-between">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-brand-indigo/10 text-brand-indigo flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-5.5 h-5.5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white mb-2 uppercase tracking-wide">
                Direct Call Coordinates
              </h4>
              <p className="text-sm text-slate-400 font-mono tracking-wide">+91 {socialLinks.whatsapp}</p>
            </div>
            <button
              onClick={handleCallRedirect}
              className="mt-6 py-2 rounded-full border border-brand-indigo/20 bg-brand-indigo/5 text-brand-indigo font-mono text-4xs uppercase tracking-widest font-bold hover:bg-brand-indigo/10 transition-colors cursor-pointer"
            >
              Call Artist Now
            </button>
          </div>

          {/* Option B: email dispatch */}
          <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-brand-purple/30 scale-100 hover:scale-[1.02] transition-all duration-300 shadow-xl text-center group flex flex-col justify-between">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-brand-purple/10 text-brand-purple flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-5.5 h-5.5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white mb-2 uppercase tracking-wide">
                Email Dispatch
              </h4>
              <p className="text-sm text-slate-400 font-mono break-all px-2 leading-tight">{socialLinks.email}</p>
            </div>
            <a
              href={`mailto:${socialLinks.email}`}
              className="mt-6 py-2 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple font-mono text-4xs uppercase tracking-widest font-bold hover:bg-brand-purple/10 transition-colors text-center inline-block cursor-pointer"
            >
              Compose Mail
            </a>
          </div>

          {/* Option C: verified Instagram gradient */}
          <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-brand-pink/30 scale-100 hover:scale-[1.02] transition-all duration-300 shadow-xl text-center group flex flex-col justify-between">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-brand-pink/10 text-brand-pink flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Instagram className="w-5.5 h-5.5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white mb-2 uppercase tracking-wide">
                Instagram Feed DM
              </h4>
              <p className="text-sm text-slate-400 font-mono tracking-wide">@{socialLinks.instagramUsername}</p>
            </div>
            <button
              onClick={handleInstagramRedirect}
              className="mt-6 py-2 rounded-full border border-brand-pink/20 bg-brand-pink/5 text-brand-pink font-mono text-4xs uppercase tracking-widest font-bold hover:bg-brand-pink/10 transition-colors cursor-pointer"
            >
              Message On Instagram
            </button>
          </div>

          {/* Option D: YouTube acoustic */}
          <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-red-500/30 scale-100 hover:scale-[1.02] transition-all duration-300 shadow-xl text-center group flex flex-col justify-between col-span-1">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Youtube className="w-5.5 h-5.5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white mb-2 uppercase tracking-wide">
                Acoustic Channel
              </h4>
              <p className="text-sm text-slate-400 font-mono tracking-wide">AnnySMusic YouTube</p>
            </div>
            <button
              onClick={handleYoutubeRedirect}
              className="mt-6 py-2 rounded-full border border-red-500/20 bg-red-500/5 text-red-500 font-mono text-4xs uppercase tracking-widest font-bold hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              Verify Videos
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
