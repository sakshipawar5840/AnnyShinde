import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { Track } from '../../types';
import { Play, Pause, Volume2, Music, ExternalLink, Disc, PlayCircle, Eye } from 'lucide-react';

export const MusicSection: React.FC = () => {
  const { tracks } = useData();
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load first track as default on load
  useEffect(() => {
    if (tracks.length > 0 && !currentTrack) {
      setCurrentTrack(tracks[0]);
    }
  }, [tracks, currentTrack]);

  // Audio effect management
  useEffect(() => {
    if (!audioRef.current) return;
    
    // Safety volume assignments
    audioRef.current.volume = volume;

    if (isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Autoplay muted block check: ", error);
          setIsPlaying(false);
        });
      }
    } else {
      audioRef.current.pause();
    }
  }, [currentTrack, isPlaying]);

  const handleTrackSelect = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <section id="music" className="relative py-24 bg-[#08080a] overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-brand-indigo/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Embedded Hidden HTML Audio module */}
      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.audioUrl}
          onTimeUpdate={onTimeUpdate}
          onLoadedMetadata={onLoadedMetadata}
          onEnded={() => setIsPlaying(false)}
        />
      )}

      <div className="max-w-7xl mx-auto px-6">
        {/* Category Badge Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="w-8 h-px bg-brand-indigo" />
            <span className="font-mono text-2xs uppercase tracking-widest text-[#a855f7] font-semibold">
              Symphony Registry
            </span>
            <span className="w-8 h-px bg-brand-indigo" />
          </div>
          <h2 className="font-serif italic font-semibold text-3xl sm:text-4xl text-white uppercase">
            Discography &{' '}
            <span className="font-sans not-italic font-black bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-pink bg-clip-text text-transparent">
              Latest Singles
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Premium Visual Audio Player */}
          <div className="lg:col-span-5">
            <div className="glass-panel border border-white/10 rounded-2xl p-6 glow-purple shadow-xl relative overflow-hidden">
              {/* Spinning Disc visualizer anchor */}
              <div className="absolute top-4 right-4 animate-[spin_5s_infinite_linear] pointer-events-none opacity-20">
                <Disc className="w-16 h-16 text-brand-purple" />
              </div>

              {/* Cover Art Box */}
              <div className="relative rounded-xl overflow-hidden mb-6 aspect-video flex items-center justify-center bg-zinc-950 border border-white/5 shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#050510] to-[#151025] opacity-50" />
                <div className="relative z-10 text-center flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-pink flex items-center justify-center mb-4 border border-white/10 ${isPlaying ? 'animate-[spin_4s_infinite_linear]' : ''}`}>
                    <Music className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-display font-semibold text-lg text-white max-w-xs truncate px-2">
                    {currentTrack ? currentTrack.title : 'No Track Selected'}
                  </h4>
                  <p className="font-mono text-xs text-brand-purple uppercase tracking-wider mt-1">
                    {currentTrack ? `${currentTrack.category} • ${currentTrack.year}` : ''}
                  </p>
                </div>
              </div>

              {/* Slider Timeline Progress controls */}
              <div className="mb-4">
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  step="0.1"
                  value={currentTime}
                  onChange={handleProgressChange}
                  className="w-full accent-brand-indigo h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between items-center text-3xs font-mono text-slate-400 mt-2">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Audio Controls (Play, volume etc) */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handlePlayToggle}
                  className="w-12 h-12 rounded-full bg-brand-indigo hover:bg-brand-indigo/90 text-white flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-md shrink-0 focus:outline-none"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="fill-white w-5 h-5" /> : <Play className="fill-white w-5 h-5 ml-0.5" />}
                </button>

                {/* Volume Module bar */}
                <div className="flex items-center gap-2.5 w-1/2 justify-end">
                  <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-24 accent-brand-indigo h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Streaming external link badges */}
              {currentTrack && (currentTrack.spotifyUrl || currentTrack.youtubeUrl) && (
                <div className="mt-6 pt-5 border-t border-white/5 flex gap-3">
                  {currentTrack.spotifyUrl && (
                    <a
                      href={currentTrack.spotifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 rounded-lg bg-[#1DB954]/10 hover:bg-[#1DB954]/20 text-[#1DB954] text-2xs font-mono font-medium tracking-wider uppercase text-center border border-[#1DB954]/25 flex items-center justify-center gap-1.5 transition-all"
                    >
                      Listen on Spotify
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Songs Scrollable Tracklist */}
          <div className="lg:col-span-7">
            <div className="glass-panel border border-white/5 rounded-2xl p-6 shadow-xl max-h-[420px] overflow-y-auto pr-2">
              <h3 className="font-display font-semibold text-lg text-white mb-6 uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-3">
                <Music className="w-5 h-5 text-brand-indigo" />
                Featured Playlist
              </h3>
              
              {tracks.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-slate-400 text-sm font-mono">No music tracks logged yet.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {tracks.map((track, idx) => {
                    const isSelected = currentTrack?.id === track.id;
                    return (
                      <div
                        key={track.id}
                        onClick={() => handleTrackSelect(track)}
                        className={`group p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'border-brand-indigo/30 bg-brand-indigo/5 shadow-[rgba(99,102,241,0.05)_0px_0px_15px]'
                            : 'border-white/5 bg-[#0f0f13]/40 hover:bg-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`font-mono text-xs w-4 ${isSelected ? 'text-brand-indigo' : 'text-slate-500'}`}>
                            {idx < 9 ? `0${idx + 1}` : idx + 1}
                          </span>
                          <div>
                            <h4 className={`text-sm font-semibold transition-colors leading-tight ${isSelected ? 'text-brand-indigo' : 'text-white group-hover:text-brand-indigo'}`}>
                              {track.title}
                            </h4>
                            <div className="flex items-center gap-3 text-3xs font-mono text-slate-500 mt-1 uppercase">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                              <span>{track.category}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                              <span>{track.year}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-3xs text-slate-500 hidden sm:inline">
                            {track.plays.toLocaleString()} plays
                          </span>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isSelected ? 'bg-brand-indigo text-white shadow-md' : 'bg-white/5 text-slate-400 group-hover:bg-brand-indigo group-hover:text-white'}`}>
                            {isSelected && isPlaying ? <Pause className="w-4.5 h-4.5" /> : <Play className="w-4.5 h-4.5 ml-0.5" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Spotify/YouTube Showcase Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="glass-panel border border-white/5 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1DB954]/10 text-[#1DB954] flex items-center justify-center">
                    <Music className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-white tracking-wide">Spotify Profile</h5>
                    <p className="text-4xs font-mono text-slate-500">Listen directly on Spotify</p>
                  </div>
                </div>
                <a
                  href="https://open.spotify.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-1 px-3.5 bg-white/5 hover:bg-white/10 rounded-full text-brand-indigo text-3xs uppercase tracking-wider border border-white/5 font-mono font-medium transition-all"
                >
                  Follow
                </a>
              </div>

              <div className="glass-panel border border-white/5 p-4 rounded-xl flex items-center justify-between col-span-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
                    <PlayCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-white tracking-wide">YouTube Channel</h5>
                    <p className="text-4xs font-mono text-slate-500">Watch music vids</p>
                  </div>
                </div>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-1 px-3.5 bg-white/5 hover:bg-white/10 rounded-full text-brand-purple text-3xs uppercase tracking-wider border border-white/5 font-mono font-medium transition-all"
                >
                  Subscribe
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
