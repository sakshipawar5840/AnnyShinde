import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { GalleryImage } from '../../types';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { gallery } = useData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Stage' | 'Studio' | 'BTS'>('All');
  
  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: ('All' | 'Stage' | 'Studio' | 'BTS')[] = ['All', 'Stage', 'Studio', 'BTS'];

  const filteredImages = gallery.filter((img) => {
    if (selectedCategory === 'All') return true;
    return img.category === selectedCategory;
  });

  const openLightbox = (imageIndex: number) => {
    // Find absolute index in the filtered list
    setLightboxIndex(imageIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (lightboxIndex === null) return;
    let newIdx = lightboxIndex;
    if (direction === 'next') {
      newIdx = (lightboxIndex + 1) % filteredImages.length;
    } else {
      newIdx = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    setLightboxIndex(newIdx);
  };

  return (
    <section id="gallery" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative accent orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-indigo/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="w-8 h-px bg-brand-indigo" />
            <span className="font-mono text-2xs uppercase tracking-widest text-brand-purple font-semibold">
              Visual Archives
            </span>
            <span className="w-8 h-px bg-brand-indigo" />
          </div>
          <h2 className="font-serif italic font-semibold text-3xl sm:text-4xl text-white uppercase mb-8">
            Concerts &{' '}
            <span className="font-sans not-italic font-black bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent">
              Stage Gallery
            </span>
          </h2>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-3 bg-white/5 backdrop-blur-lg border border-white/10 p-1.5 rounded-full max-w-sm sm:max-w-md mx-auto relative z-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`py-2 px-5 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Image Grid */}
        {filteredImages.length === 0 ? (
          <div className="text-center py-20 bg-[#0f0f13]/30 rounded-2xl border border-white/5">
            <p className="text-slate-400 font-mono text-sm leading-relaxed">
              No photographs available in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {filteredImages.map((img, index) => (
              <div
                key={img.id}
                onClick={() => openLightbox(index)}
                className="group relative rounded-2xl overflow-hidden glass-panel border border-white/5 shadow-lg group aspect-[4/3] cursor-pointer"
              >
                {/* Visual Image container */}
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-full object-cover grayscale opacity-90 transition-all duration-500 scale-100 group-hover:scale-105 group-hover:grayscale-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Grid Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
                
                {/* Information Card content */}
                <div className="absolute bottom-0 left-0 w-full p-5 text-left transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 relative z-10 flex items-center justify-between pointer-events-none">
                  <div>
                    <span className="font-mono text-4xs uppercase tracking-widest text-brand-indigo font-bold px-2.5 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20">
                      {img.category}
                    </span>
                    <h4 className="font-display font-bold text-sm text-white mt-3 leading-tight truncate max-w-[180px] sm:max-w-[220px]">
                      {img.title}
                    </h4>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/15">
                    <Maximize2 className="w-4.5 h-4.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Full-Screen Immersive Lightbox Modal */}
        {lightboxIndex !== null && filteredImages[lightboxIndex] && (
          <div className="fixed inset-0 z-50 bg-[#040406]/95 backdrop-blur-md flex items-center justify-center p-4">
            {/* Close touch panel area */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={closeLightbox} />

            {/* Top Toolbar actions */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
              <div>
                <span className="font-mono text-3xs uppercase tracking-widest text-brand-indigo font-bold px-2 py-0.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/20">
                  {filteredImages[lightboxIndex].category}
                </span>
                <span className="text-slate-400 font-mono text-xs ml-3">
                  {lightboxIndex + 1} / {filteredImages.length}
                </span>
              </div>
              
              <button
                onClick={closeLightbox}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/12 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer hover:bg-white/10 transition-colors z-20 focus:outline-none"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation buttons */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer hover:bg-white/10 transition-colors z-20 focus:outline-none"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer hover:bg-white/10 transition-colors z-20 focus:outline-none"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Lightbox Display Image container */}
            <div className="relative max-w-4xl max-h-[80vh] z-10 flex flex-col items-center">
              <img
                src={filteredImages[lightboxIndex].imageUrl}
                alt={filteredImages[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <h3 className="font-display font-medium text-base text-white mt-5 tracking-wide text-center">
                {filteredImages[lightboxIndex].title}
              </h3>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
