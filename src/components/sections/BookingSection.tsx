import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const BookingSection: React.FC = () => {
  const { addBooking, socialLinks } = useData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    date: '',
    venue: '',
    budget: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const eventTypes = [
    'Wedding Extravaganza',
    'Concert / Festival Act',
    'Elite Corporate Gala',
    'Cultural Event',
    'Private Birthday Acoustic',
    'Custom Special Occasion'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Verification validations
    if (!formData.name || !formData.phone || !formData.date || !formData.message) {
      setErrorMsg('Please populate all required fields (*)');
      return;
    }

    setLoading(true);
    try {
      // Save to database
      await addBooking({
        name: formData.name,
        email: '',
        phone: formData.phone,
        eventType: formData.eventType,
        date: formData.date,
        venue: formData.venue || 'TBD (To Be Determined)',
        budget: formData.budget || 'Inquire Price',
        message: formData.message
      });

      // WhatsApp formatted pre-fill template text as requested
      const prefillMessage = `New Booking Request\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEvent Type: ${formData.eventType}\nDate: ${formData.date}\nMessage: ${formData.message}`;
      
      const targetPhone = socialLinks.whatsapp || '9518795374';
      const cleanPhone = targetPhone.replace(/\D/g, ''); // strip spaces, plus sign etc
      
      const encodedMsg = encodeURIComponent(prefillMessage);
      const whatsappUrl = `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}?text=${encodedMsg}`;

      setLoading(false);
      setSuccess(true);
      
      // Delay click redirect to let user read the completion modal
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);

      // Clean inputs
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: 'Wedding Extravaganza',
        date: '',
        venue: '',
        budget: '',
        message: ''
      });
    } catch (err) {
      console.error(err);
      setLoading(false);
      setErrorMsg('Action encountered an error. Please try again.');
    }
  };

  return (
    <section id="booking-form" className="relative py-24 bg-[#08080a] overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-brand-indigo/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-brand-purple/5 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="w-8 h-px bg-brand-indigo" />
            <span className="font-mono text-2xs uppercase tracking-widest text-[#a855f7] font-semibold animate-pulse">
              Secure Slots Portal
            </span>
            <span className="w-8 h-px bg-brand-indigo" />
          </div>
          <h2 className="font-serif italic font-semibold text-3xl sm:text-4xl text-white uppercase">
            Inquire Live Booking{' '}
            <span className="font-sans not-italic font-black bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent">
              Reservation
            </span>
          </h2>
        </div>

        {/* Success / Complete Box overlay panel */}
        {success ? (
          <div className="glass-panel border border-emerald-500/30 bg-emerald-950/10 p-10 rounded-2xl text-center glow-purple max-w-lg mx-auto shadow-2xl animate-in zoom-in-95 duration-300">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-6 animate-bounce" />
            <h3 className="font-display font-bold text-xl text-white uppercase tracking-wider mb-3">
              Request Logged Safely!
            </h3>
            <p className="font-sans text-sm text-slate-300 leading-relaxed mb-6">
              Your inquiry has been successfully recorded in our central console. We are now redirecting you to WhatsApp to complete your message with the performers instantly!
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="px-6 py-2 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple font-mono text-2xs uppercase tracking-widest hover:bg-brand-purple/10 transition-colors cursor-pointer"
            >
              Log Another Request
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleBookingSubmit}
            className="glass-panel border border-white/5 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6 select-text max-w-3xl mx-auto"
          >
            {errorMsg && (
              <div className="flex items-center gap-2.5 p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 font-mono text-xs select-none">
                <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div>
                <label className="block font-mono text-4xs uppercase tracking-widest text-brand-purple mb-2 font-bold select-none">
                  Inquirer Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  required
                  className="w-full bg-[#050508] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-indigo/60 transition-colors font-medium shadow-inner"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-mono text-4xs uppercase tracking-widest text-brand-indigo mb-2 font-bold select-none">
                  Phone Coordinates *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter digits (e.g. 91xxxxxxxx)"
                  required
                  className="w-full bg-[#050508] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-indigo/60 transition-colors font-medium shadow-inner"
                />
              </div>

              {/* Event Type Select */}
              <div>
                <label className="block font-mono text-4xs uppercase tracking-widest text-[#a855f7] mb-2 font-bold select-none">
                  Event Performance Style
                </label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  className="w-full bg-[#050510] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-slate-300 focus:outline-none focus:border-brand-indigo/60 transition-colors font-medium cursor-pointer shadow"
                >
                  {eventTypes.map((t) => (
                    <option key={t} value={t} className="bg-zinc-950 text-white font-medium">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Event Date picker */}
              <div>
                <label className="block font-mono text-4xs uppercase tracking-widest text-brand-purple mb-2 font-bold select-none">
                  Target Event Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#050508] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-slate-300 focus:outline-none focus:border-brand-indigo/60 transition-colors font-medium shadow-inner"
                />
              </div>

              {/* Venue Location */}
              <div>
                <label className="block font-mono text-4xs uppercase tracking-widest text-slate-400 mb-2 font-semibold select-none">
                  Venue Location (City / State)
                </label>
                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleInputChange}
                  placeholder="e.g. Udaipur Palace, RJ"
                  className="w-full bg-[#050508] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-indigo/60 transition-colors font-medium shadow-inner"
                />
              </div>

            </div>

            {/* Message Details */}
            <div>
              <label className="block font-mono text-4xs uppercase tracking-widest text-brand-indigo mb-2 font-bold select-none">
                Details & Specific Notes *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                required
                placeholder="Details of performance expected, schedule timestamps, and acoustic details..."
                className="w-full bg-[#050508] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-indigo/60 transition-colors font-medium shadow-inner resize-none"
              />
            </div>

            {/* Custom styled Pill booking action button */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={loading}
                className="btn-premium py-4 px-12 text-sm uppercase tracking-widest font-black max-w-sm mx-auto shadow-xl"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Hydrating Portal...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4.5 h-4.5" />
                    Book Your Event
                  </span>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};
