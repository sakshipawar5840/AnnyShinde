import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { Calendar, PlaySquare, Music, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1400',
      tagline: 'Live Performance Concerts & Celebrations'
    },
    {
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1400',
      tagline: 'Timeless Melodies & Cinematic Symphony'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full h-[85vh] sm:h-[90vh] flex items-center justify-center overflow-hidden bg-[#020203]"
    >
      {/* Premium Slides Crossfader */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            activeSlide === index ? 'opacity-50 scale-100' : 'opacity-0 scale-105'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={slide.image}
            alt="Anny's Music Performance"
            className="w-full h-full object-cover transition-transform duration-[10000ms] ease-out scale-105 active:scale-110"
            style={{
              animation: activeSlide === index ? 'kenburns 15s ease-out infinite alternate' : 'none'
            }}
          />
        </div>
      ))}

      {/* Luxury Color overlays & radial gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050505]/50 to-[#050505] z-10" />

      {/* Decorative dynamic glows */}
      <div className="absolute top-1/4 left-1/3 w-[350px] h-[350px] bg-brand-indigo/15 rounded-full blur-[120px] animate-pulse pointer-events-none z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] bg-brand-purple/15 rounded-full blur-[120px] animate-pulse pointer-events-none z-10" />

      {/* Content Layout */}
      <div className="relative max-w-5xl mx-auto px-6 text-center z-20 flex flex-col items-center select-none pt-12">
        {/* Animated Accent Badge */}
        <div className="mb-6 inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl animate-in fade-in slide-in-from-top-6 duration-700">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-pink relative flex">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-pink" />
          </span>
          <span className="font-mono text-3xs font-semibold uppercase tracking-widest text-slate-300">
            {slides[activeSlide].tagline}
          </span>
        </div>

        {/* Hero Main Heading: "Anny's Music" */}
        <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter text-white mb-6 animate-in fade-in zoom-in-95 duration-1000">
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Anny's
          </span>{' '}
          <span className="bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent italic font-serif">
            Music
          </span>
        </h1>

        {/* Subheading in premium glassmorphic block */}
        <div className="max-w-3xl mx-auto p-6 sm:px-10 rounded-2xl bg-black/40 backdrop-blur-md border border-white/5 shadow-2xl mb-10 transform scale-100 hover:scale-[1.01] transition-all duration-300">
          <p className="font-sans text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light">
            Creating unforgettable musical experiences through live performances, celebrations and timeless melodies.
          </p>
        </div>

        {/* Call to Actions CTA row */}
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center w-full sm:w-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <button
            onClick={() => onNavigate('booking-form')}
            className="btn-premium w-full sm:w-auto py-4 px-10 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-black shadow-lg shadow-brand-indigo/25 hover:shadow-brand-indigo/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Calendar className="w-4.5 h-4.5 shrink-0" />
            Book My Event
          </button>

          <button
            onClick={() => onNavigate('videos')}
            className="btn-secondary w-full sm:w-auto py-4 px-10 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-black bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <PlaySquare className="w-4.5 h-4.5 shrink-0 text-brand-pink" />
            Watch Reels
          </button>
        </div>
      </div>

      {/* Miniature manual slide dots */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeSlide === idx
                ? 'w-8 bg-brand-pink'
                : 'bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Rhythmic equalizer waves at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#050505] to-transparent z-15 pointer-events-none" />

      {/* Injected premium styling */}
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
};

