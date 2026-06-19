import React from 'react';
import { useData } from '../context/DataContext';
import { Youtube, Instagram, MessageCircle, MessageSquare } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { socialLinks } = useData();

  const handleWhatsAppRedirect = () => {
    const defaultText = encodeURIComponent("Hello Anny, I would like to inquire about booking a live performance!");
    let cleanPhone = (socialLinks.whatsapp || '9518795374').replace(/\D/g, '');
    if (cleanPhone.length === 10) {
      cleanPhone = '91' + cleanPhone;
    }
    const targetUrl = `https://wa.me/${cleanPhone}?text=${defaultText}`;
    window.open(targetUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 group animate-in fade-in slide-in-from-bottom-6 duration-1000">
      
      {/* 1. Instagram Button with premium custom hover glow */}
      <a
        href={socialLinks.instagram || 'https://instagram.com'}
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-[0_0_15px_rgba(238,42,123,0.3)] hover:shadow-[0_0_25px_rgba(238,42,123,0.6)] cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 relative peer"
        aria-label="Visit Instagram Profile"
      >
        <Instagram className="w-5.5 h-5.5 transition-transform duration-300 hover:rotate-6" />
        <span className="absolute right-14 bg-[#09090c] border border-white/5 text-white text-4xs uppercase tracking-widest font-mono py-1 px-3.5 rounded-lg opacity-0 pointer-events-none transition-all duration-300 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 shadow-2xl backdrop-blur-md">
          Instagram
        </span>
      </a>

      {/* 2. YouTube Button with brand red footprint */}
      <a
        href={socialLinks.youtube || 'https://youtube.com'}
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 rounded-full bg-gradient-to-r from-red-600 to-red-500 text-white flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 relative"
        aria-label="Visit YouTube Channel"
      >
        <Youtube className="w-5.5 h-5.5 transition-transform duration-300 hover:rotate-6" />
        <span className="absolute right-14 bg-[#09090c] border border-white/5 text-white text-4xs uppercase tracking-widest font-mono py-1 px-3.5 rounded-lg opacity-0 pointer-events-none transition-all duration-300 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 shadow-2xl backdrop-blur-md">
          YouTube
        </span>
      </a>

      {/* 3. Primary WhatsApp Live chat button */}
      <button
        onClick={handleWhatsAppRedirect}
        className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 relative group/btn"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-25 animate-ping group-hover:scale-125 transition-transform" />
        <MessageCircle className="w-6.5 h-6.5 relative z-10 transition-transform duration-300 hover:rotate-6 fill-white text-[#25D366]" />
        <span className="absolute right-14 bg-[#09090c] border border-white/5 text-white text-4xs uppercase tracking-widest font-mono py-1 px-3.5 rounded-lg opacity-0 pointer-events-none transition-all duration-300 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 shadow-2xl backdrop-blur-md">
          WhatsApp
        </span>
      </button>

    </div>
  );
};
