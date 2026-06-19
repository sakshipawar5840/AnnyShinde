import React from 'react';
import { useData } from '../context/DataContext';
import { Mail, Phone, MapPin, Youtube, Instagram, Lock, Music } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin, isAdminLoggedIn }) => {
  const { socialLinks, artistInfo } = useData();

  return (
    <footer className="relative bg-[#08080a] border-t border-white/5 py-16 overflow-hidden">
      {/* Background Decorative glow spheres */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-purple/5 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-blue/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Column 1: branding */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <span className="font-display font-black text-xl tracking-wider text-white">
                AnnySMusic
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm mb-6 leading-relaxed">
              Elevating special occasions with live premium performances, acoustic harmonies, and immersive soundscapes across the country.
            </p>
            <div className="flex flex-col gap-3">
              <span className="text-5xs font-mono uppercase tracking-widest text-slate-500 font-bold block">Connect with Anny Shinde:</span>
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl border border-white/5 bg-[#0e0e13] flex items-center justify-center text-slate-400 hover:text-brand-pink hover:border-brand-pink/30 hover:bg-brand-pink/5 transition-all shadow-md group"
                  title="Official Instagram"
                >
                  <Instagram className="w-4.5 h-4.5 group-hover:rotate-3 transition-transform" />
                </a>
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl border border-white/5 bg-[#0e0e13] flex items-center justify-center text-slate-300 hover:text-red-500 hover:border-red-500/30 hover:bg-red-500/5 transition-all shadow-md group"
                  title="Official YouTube Channel"
                >
                  <Youtube className="w-4.5 h-4.5 group-hover:rotate-3 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display text-xs font-semibold text-white tracking-widest uppercase mb-4">
              Quick Jumps
            </h4>
            <ul className="space-y-2.5">
              {['Home', 'About', 'Music', 'Gallery', 'Videos', 'Events', 'Contact'].map((item) => {
                const sectionMap: Record<string, string> = {
                  'Home': 'home',
                  'About': 'about',
                  'Music': 'music',
                  'Gallery': 'gallery',
                  'Videos': 'videos',
                  'Events': 'events',
                  'Contact': 'contact'
                };
                return (
                  <li key={item}>
                    <button
                      onClick={() => onNavigate(sectionMap[item])}
                      className="text-sm text-slate-400 hover:text-brand-blue transition-colors text-left cursor-pointer font-medium"
                    >
                      {item}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Contact coordinates */}
          <div>
            <h4 className="font-display text-xs font-semibold text-white tracking-widest uppercase mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-medium text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4.5 h-4.5 text-brand-blue shrink-0 mt-0.5" />
                <span>+91 {socialLinks.whatsapp}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4.5 h-4.5 text-brand-purple shrink-0 mt-0.5" />
                <span className="break-all">{socialLinks.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-brand-pink shrink-0 mt-0.5" />
                <span>Available Nationwide & Worldwide</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} AnnySMusic. All Rights Reserved. Crafted with Premium Design and Sound Wave Sync.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenAdmin}
              className={`flex items-center gap-1.5 text-2xs uppercase tracking-widest font-bold py-1.5 px-3.5 rounded-full border transition-all duration-300 cursor-pointer ${
                isAdminLoggedIn
                  ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500/10'
                  : 'border-brand-purple/20 bg-brand-purple/5 text-brand-purple/80 hover:text-brand-purple hover:border-brand-purple/40 hover:scale-105'
              }`}
            >
              <Lock className="w-3 h-3" />
              {isAdminLoggedIn ? 'Admin Panel' : 'Admin Login'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
