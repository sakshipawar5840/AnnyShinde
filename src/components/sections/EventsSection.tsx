import React from 'react';
import { useData } from '../../context/DataContext';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

interface EventsSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onNavigate }) => {
  const { events } = useData();

  // Helper to format clean dates elegantly (e.g. Nov 20, 2026)
  const formatEventDate = (dateString: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
      const dateObj = new Date(dateString);
      return dateObj.toLocaleDateString('en-US', options);
    } catch (e) {
      return dateString;
    }
  };

  const getDayLabel = (dateString: string) => {
    try {
      const dateObj = new Date(dateString);
      return dateObj.getDate();
    } catch (e) {
      return '•';
    }
  };

  const getMonthLabel = (dateString: string) => {
    try {
      const dateObj = new Date(dateString);
      return dateObj.toLocaleDateString('en-US', { month: 'short' });
    } catch (e) {
      return 'Event';
    }
  };

  const isUpcoming = (dateString: string) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const eventDate = new Date(dateString);
      return eventDate >= today;
    } catch (e) {
      return true;
    }
  };

  // Sort events by date ascending
  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <section id="events" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background soft decoration lines */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="w-8 h-px bg-brand-indigo" />
            <span className="font-mono text-2xs uppercase tracking-widest text-[#a855f7] font-semibold">
              Live Coordinates
            </span>
            <span className="w-8 h-px bg-brand-indigo" />
          </div>
          <h2 className="font-serif italic font-semibold text-3xl sm:text-4xl text-white uppercase leading-tight">
            Schedule &{' '}
            <span className="font-sans not-italic font-black bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent">
              Live Concerts
            </span>
          </h2>
        </div>

        {/* Schedule layout items */}
        {sortedEvents.length === 0 ? (
          <div className="text-center py-20 bg-[#0f0f13]/30 rounded-2xl border border-white/5 max-w-4xl mx-auto">
            <p className="text-slate-400 font-mono text-sm leading-relaxed">
              No dates scheduled currently. Please check back soon or inquire custom bookings below.
            </p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6 relative z-10 select-text">
            {sortedEvents.map((ev) => {
              const active = isUpcoming(ev.date);
              return (
                <div
                  key={ev.id}
                  className={`group p-6 rounded-2xl border glass-panel transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl ${
                    active 
                      ? 'border-brand-purple/20 bg-brand-purple/5 hover:border-brand-indigo/40 hover:shadow-[0_0_20px_rgba(99,102,241,0.1)]'
                      : 'border-white/5 opacity-65 grayscale hover:grayscale-0 hover:opacity-100'
                  }`}
                >
                  
                  {/* Left Side: Calendar date badge */}
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center shrink-0 shadow">
                      <span className="font-display font-black text-xl text-white group-hover:text-brand-indigo transition-colors leading-none mb-1">
                        {getDayLabel(ev.date)}
                      </span>
                      <span className="font-mono text-4xs uppercase tracking-widest text-brand-indigo font-bold">
                        {getMonthLabel(ev.date)}
                      </span>
                    </div>

                    {/* Middle elements details */}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-brand-indigo transition-colors">
                          {ev.title}
                        </h3>
                        {active && (
                          <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-4xs font-mono font-bold text-brand-indigo uppercase tracking-wider">
                            Upcoming
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-3xs font-mono text-slate-400 mt-2 uppercase">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand-purple/80" />
                          {ev.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-pink/80" />
                          {ev.venue}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: City Coordinate Info Card */}
                  <div className="flex items-center justify-between md:justify-end border-t border-white/5 pt-4 md:border-t-0 md:pt-0 shrink-0">
                    <div className="text-left md:text-right">
                      <p className="font-display text-xs text-white font-bold">{ev.location}</p>
                      <p className="font-mono text-4xs text-slate-500 uppercase mt-1">Venue Coordinates</p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Quick Inquire Banner CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <div className="glass-panel border border-brand-indigo/10 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-indigo/5 rounded-full blur-3xl pointer-events-none" />
            
            <Sparkles className="w-8 h-8 text-brand-gold mx-auto mb-4 animate-spin-slow" style={{ animationDuration: '8s' }} />
            <h3 className="font-display font-bold text-lg sm:text-xl text-white uppercase tracking-wider mb-3">
              Want Anny Live At Your Private Celebration?
            </h3>
            <p className="font-sans text-sm text-slate-400 max-w-lg mx-auto mb-6">
              Book special acoustic sessions or high-energy festival coordinates customized to your venue specifications and event outline.
            </p>
            <button
              onClick={() => onNavigate('booking-form')}
              className="btn-premium px-8 py-3.5 text-xs font-bold uppercase tracking-wider mx-auto"
            >
              <Calendar className="w-4.5 h-4.5 shrink-0" />
              Settle Your Date Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
