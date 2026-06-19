import React, { useState, useEffect } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { MusicSection } from './components/sections/MusicSection';
import { GallerySection } from './components/sections/GallerySection';
import { VideosSection } from './components/sections/VideosSection';
import { EventsSection } from './components/sections/EventsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { BookingSection } from './components/sections/BookingSection';
import { ContactSection } from './components/sections/ContactSection';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ArrowUp, RefreshCw, BadgeInfo } from 'lucide-react';

const AppContent: React.FC = () => {
  const { isDbReady } = useData();
  const [currentView, setCurrentView] = useState<'home' | 'admin-login' | 'admin-dashboard'>(() => {
    try {
      const active = localStorage.getItem('annyAdminSessionActive');
      return active === 'true' ? 'admin-dashboard' : 'home';
    } catch {
      return 'home';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show back-to-top buttons and activate scroll observer highlighting
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      if (currentView !== 'home') return;

      const sections = ['home', 'about', 'music', 'gallery', 'videos', 'events', 'contact', 'booking-form'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            // Map the booking form segment highlights to contact link indicator
            setActiveSection(section === 'booking-form' ? 'contact' : section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleNavigate = (sectionId: string) => {
    setCurrentView('home');
    
    // Tiny timeout to let viewport switch to home state before scrolling to tag positions
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId === 'booking-form' ? 'contact' : sectionId);
      }
    }, 80);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Base loader if IndexDb database is booting
  if (!isDbReady) {
    return (
      <div className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
          <RefreshCw className="w-10 h-10 text-brand-indigo animate-spin shrink-0" />
          <span className="absolute inline-flex h-full w-full rounded-full bg-brand-indigo/15 scale-110 opacity-30 animate-pulse" />
        </div>
        <h2 className="font-serif italic font-semibold text-xl text-white uppercase tracking-wider">
          Loading AnnySMusic
        </h2>
        <p className="font-mono text-4xs text-brand-purple uppercase tracking-widest mt-1">
          Synchronizing IndexedDB Local Safe Caches...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col justify-between selection:bg-brand-blue/30 relative">
      
      {/* Top sticky transparent glassmorphic header */}
      {currentView !== 'admin-dashboard' && (
        <Header
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenAdmin={() => setCurrentView(currentView === 'admin-dashboard' ? 'home' : 'admin-login')}
        />
      )}

      {/* Primary view multiplexer */}
      <div className="flex-1">
        {currentView === 'home' && (
          <div className="animate-in fade-in duration-500">
            {/* Scrollable homepage slices */}
            <HeroSection onNavigate={handleNavigate} />
            <AboutSection />
            <VideosSection />
            <GallerySection />
            <EventsSection onNavigate={handleNavigate} />
            <BookingSection />
            <ContactSection />
          </div>
        )}

        {currentView === 'admin-login' && (
          <div className="animate-in zoom-in-95 duration-300">
            <AdminLogin
              onLoginSuccess={() => {
                localStorage.setItem('annyAdminSessionActive', 'true');
                setCurrentView('admin-dashboard');
              }}
              onClose={() => setCurrentView('home')}
            />
          </div>
        )}

        {currentView === 'admin-dashboard' && (
          <div className="animate-in fade-in duration-300">
            <AdminDashboard onLogout={() => {
              localStorage.removeItem('annyAdminSessionActive');
              setCurrentView('home');
            }} />
          </div>
        )}
      </div>

      {/* Bottom responsive clean footer */}
      {currentView !== 'admin-dashboard' && (
        <Footer
          onNavigate={handleNavigate}
          onOpenAdmin={() => setCurrentView('admin-login')}
          isAdminLoggedIn={currentView === 'admin-dashboard'}
        />
      )}

      {/* Floating Call-to-action indicators */}
      {currentView !== 'admin-dashboard' && (
        <>
          <FloatingWhatsApp />
          
          {/* Back to top scroll button */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="fixed bottom-24 right-6 z-40 w-11 h-11 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-all duration-300"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
        </>
      )}

    </div>
  );
};

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
