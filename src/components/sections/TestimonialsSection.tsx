import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useData();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (testimonials.length === 0) return null;

  return (
    <section className="relative py-20 bg-[#050505] overflow-hidden border-t border-b border-white/5">
      {/* Decorative quotes icons in background */}
      <div className="absolute top-10 left-10 text-brand-purple/5 select-none pointer-events-none">
        <Quote className="w-48 h-48 rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* Title miniature header */}
        <div className="flex justify-center items-center gap-2 mb-8">
          <span className="w-8 h-px bg-brand-indigo" />
          <span className="font-mono text-2xs uppercase tracking-widest text-[#a855f7] font-semibold">
            Client Review Board
          </span>
          <span className="w-8 h-px bg-brand-indigo" />
        </div>

        {/* Selected index slider with transparent transition */}
        <div className="min-h-[220px] sm:min-h-[180px] flex flex-col justify-center items-center">
          
          {/* Stars layout Row */}
          <div className="flex gap-1 mb-6 justify-center animate-pulse">
            {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Comment Typography text */}
          <p className="font-serif italic font-medium text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed italic mb-6 select-text">
            "{testimonials[currentIndex].comment}"
          </p>

          {/* Review Author credentials */}
          <div>
            <h4 className="font-display font-bold text-sm text-white tracking-wide">
              {testimonials[currentIndex].name}
            </h4>
            <p className="font-mono text-4xs uppercase tracking-widest text-brand-purple mt-0.5">
              {testimonials[currentIndex].role}
            </p>
          </div>

        </div>

        {/* Carousel buttons indicators */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-6 bg-brand-purple' : 'bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
