import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Menu, X, Calendar, Music } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate, onOpenAdmin }) => {
  const { socialLinks } = useData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Videos', id: 'videos' },
    { label: 'Events', id: 'events' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Book Now', id: 'booking-form' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050508]/75 backdrop-blur-lg border-b border-white/10 py-3 shadow-2xl shadow-black/80'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Name Logo */}
        <button
          onClick={() => handleItemClick('home')}
          className="flex items-center group cursor-pointer text-left"
        >
          <span className="font-display font-black text-2xl tracking-wider bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent group-hover:text-white transition-colors">
            AnnySMusic
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 bg-white/5 backdrop-blur-xl px-7 py-2.5 rounded-full border border-white/10 shadow-lg justify-center transform hover:scale-[1.01] transition-transform">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`relative font-sans text-[11px] uppercase tracking-widest font-semibold cursor-pointer transition-colors duration-300 ${
                activeSection === item.id 
                  ? 'text-brand-pink' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2.5px] rounded-full bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink shadow-[0_0_12px_rgba(236,72,153,0.8)]" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button CTA - Book Now */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleItemClick('booking-form')}
            className="btn-premium flex items-center gap-2 px-6 py-2.5 text-xs font-semibold shadow-md cursor-pointer uppercase tracking-wider"
          >
            <Calendar className="w-4 h-4" />
            Book Your Event
          </button>
        </div>

        {/* Mobile Navigation Toggle Button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => handleItemClick('booking-form')}
            className="px-4 py-2 text-xs font-semibold rounded-full bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink flex items-center gap-1 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white cursor-pointer hover:bg-white/5 rounded-full"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#050505]/95 border-b border-white/10 shadow-2xl py-6 px-6 z-50 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`py-2 text-left font-display text-xs uppercase tracking-widest font-semibold border-b border-white/5 cursor-pointer flex justify-between items-center ${
                  activeSection === item.id 
                    ? 'text-white font-bold' 
                    : 'text-slate-400'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-brand-indigo to-brand-pink" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
