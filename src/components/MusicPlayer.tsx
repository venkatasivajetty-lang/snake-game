import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music as MusicIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DUMMY_TRACKS, Track } from '../constants';
import { cn } from '../lib/utils';

interface MusicPlayerProps {
  onTrackChange?: (track: Track) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ onTrackChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (onTrackChange) onTrackChange(currentTrack);
  }, [currentTrack, onTrackChange]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentTrackIndex + 1) % DUMMY_TRACKS.length;
    } else {
      nextIndex = (currentTrackIndex - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length;
    }
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Auto-play failed", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
    setProgress(newProgress);
  };

  return (
    <div className="w-full max-w-xl mx-auto p-4 bg-black border-4 border-cyan-400/30 relative overflow-hidden glitch-border">
      {/* Background Static Noise Flare */}
      <div 
        className="absolute inset-0 opacity-5 transition-colors duration-1000 pointer-events-none"
        style={{ 
          background: `conic-gradient(from 180deg at 50% 50%, ${currentTrack.color}, #000, ${currentTrack.color})` 
        }}
      />

      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />

      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
        {/* Album Art */}
        <div className="relative">
          <motion.div
            key={currentTrack.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            className="w-32 h-32 md:w-32 md:h-32 bg-black border-2 border-fuchsia-500 overflow-hidden shadow-[5px_5px_0_#ff00ff]"
          >
            <img 
              src={currentTrack.coverUrl} 
              alt={currentTrack.title}
              className="w-full h-full object-cover filter grayscale sepia hue-rotate-[280deg] saturate-[300%]"
            />
          </motion.div>
        </div>

        {/* Info & Controls */}
        <div className="flex-1 w-full space-y-4">
          <div className="bg-cyan-950/20 p-2 border-l-2 border-cyan-400">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center md:text-left"
              >
                <h2 className="text-xs font-black text-cyan-400 tracking-[0.3em] uppercase mb-1">
                  TRACK::[{(currentTrackIndex + 1).toString().padStart(2, '0')}]
                </h2>
                <h3 className="text-xl font-digital text-white tracking-widest leading-none glitch">
                  {currentTrack.title.toUpperCase()}
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Bar (RAW) */}
          <div className="space-y-1">
            <div className="flex justify-between text-[8px] font-mono text-cyan-900">
                <span>PHASE_OFFSET</span>
                <span>SYNC_LEVEL_{Math.round(progress)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={progress || 0}
              onChange={handleProgressChange}
              className="w-full h-4 bg-zinc-950 appearance-none cursor-pointer border-2 border-cyan-900 accent-cyan-400 p-1"
              style={{
                background: `linear-gradient(to right, #00ffff44 ${progress}%, #111 ${progress}%)`
              }}
            />
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => handleSkip('prev')}
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
                aria-label="Previous track"
              >
                <SkipBack size={18} />
              </button>
              
              <button
                onClick={togglePlay}
                className="w-12 h-12 flex items-center justify-center bg-cyan-400 text-black hover:bg-fuchsia-500 hover:text-white transition-all shadow-[4px_4px_0_#ff00ff44]"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
              </button>

              <button 
                onClick={() => handleSkip('next')}
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
                aria-label="Next track"
              >
                <SkipForward size={18} />
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-cyan-900">
              [VOL_STREAM]
              <div className="w-16 h-1 bg-cyan-900 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Visualizer Mockup (Aggressive) */}
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-[1px] h-12 pointer-events-none opacity-40">
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [2, Math.random() * 40 + 5, 2] : 2 
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 0.1 + Math.random() * 0.4,
              ease: "linear"
            }}
            className="flex-1 bg-cyan-400"
          />
        ))}
      </div>
    </div>
  );
};
