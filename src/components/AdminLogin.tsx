import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldCheck, HelpCircle } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onClose: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onClose }) => {
  const { adminEmail, adminPass } = useData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    setTimeout(() => {
      // Validate credentials against state settings
      if (email.toLowerCase() === adminEmail.toLowerCase() && password === adminPass) {
        setLoading(false);
        onLoginSuccess();
      } else {
        setLoading(false);
        setErrorMsg('Invalid login credentials. Please confirm and try again.');
      }
    }, 1200);
  };

  return (
    <div className="min-h-[85vh] py-20 px-6 flex items-center justify-center select-text relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-purple/5 blur-[100px] pointer-events-none" />

      {/* Login visual wrapper box */}
      <div className="glass-panel border border-brand-purple/25 bg-[#0b0b0f]/80 p-8 sm:p-10 rounded-3xl glow-purple max-w-md w-full relative overflow-hidden shadow-2xl relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top bar containing BACK ARROW */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white uppercase tracking-wider cursor-pointer font-bold focus:outline-none"
            aria-label="Back to home page"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          <div className="flex items-center gap-1">
            <Lock className="w-4.5 h-4.5 text-brand-purple" />
            <span className="font-mono text-4xs uppercase tracking-widest text-[#8B5CF6] font-bold">
              Secure Office
            </span>
          </div>
        </div>

        {/* Header elements */}
        <div className="text-center mb-8">
          <h2 className="font-display font-black text-2xl text-white uppercase tracking-wider">
            Admin Console
          </h2>
          <p className="font-mono text-4xs uppercase tracking-widest text-brand-blue mt-1">
            Authorized Entry Only
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl border border-red-500/25 bg-red-500/5 text-red-500 font-mono text-2xs leading-snug">
            {errorMsg}
          </div>
        )}

        {/* Submit Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email input */}
          <div className="relative">
            <label className="block font-mono text-4xs uppercase tracking-widest text-slate-400 mb-2 font-semibold">
              Admin Registered Email
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                required
                className="w-full bg-black border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-slate-700 font-medium focus:outline-none focus:border-brand-purple/60 focus:ring-1 focus:ring-brand-purple/40"
              />
            </div>
          </div>

          {/* Password Input with hide/show toggler */}
          <div className="relative">
            <div className="flex justify-between items-center mb-2">
              <label className="block font-mono text-4xs uppercase tracking-widest text-slate-400 font-semibold">
                Secret Passkey Phrase
              </label>
              
              <button
                type="button"
                onClick={() => {
                  alert("Credential hint:\nEmail: annyshinde43@gmail.com\nPassword: Anny@5374\n(You can edit this safely under Dashboard settings.)");
                }}
                className="text-4xs text-slate-600 hover:text-brand-blue/80 flex items-center gap-1 font-mono focus:outline-none cursor-pointer"
              >
                <HelpCircle className="w-3 h-3" />
                Hint
              </button>
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-black border border-white/10 rounded-xl pl-4 pr-12 py-3.5 text-sm text-white placeholder-slate-700 font-medium focus:outline-none focus:border-brand-purple/60 focus:ring-1 focus:ring-brand-purple/40 tracking-wider"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer focus:outline-none"
                aria-label="Toggle password view"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Remember Me box row */}
          <div className="flex items-center justify-between pb-2 text-3xs font-mono text-slate-400 select-none">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="accent-brand-purple w-3.5 h-3.5 bg-black border border-white/10 rounded"
              />
              <span>Remember Me</span>
            </label>
            <button
              type="button"
              onClick={() => {
                alert("Please contact the primary system architect at annyshinde43@gmail.com to request manual credentials repairs!");
              }}
              className="hover:text-brand-purple transition-colors cursor-pointer font-bold focus:outline-none"
            >
              Forgot Token?
            </button>
          </div>

          {/* Secure Login submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-premium w-full py-3.5 text-xs font-bold uppercase tracking-widest cursor-pointer mt-4"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Encrypting Access...
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4.5 h-4.5" />
                Access Authorized Deck
              </span>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
