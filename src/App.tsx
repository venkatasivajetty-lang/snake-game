/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Gamepad2, Trophy, Headphones } from 'lucide-react';
import { SnakeGame } from './components/SnakeGame.tsx';
import { MusicPlayer } from './components/MusicPlayer.tsx';
import { Track, DUMMY_TRACKS } from './constants.ts';
import { cn } from './lib/utils.ts';

export default function App() {
  const [score, setScore] = useState(0);
  const [currentTrack, setCurrentTrack] = useState<Track>(DUMMY_TRACKS[0]);

  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono selection:bg-fuchsia-500/40 overflow-x-hidden relative">
      <div className="noise" />
      <div className="scanlines" />

      <header className="relative z-10 px-8 py-10 flex flex-col md:flex-row items-center justify-between border-b-2 border-cyan-400/20 bg-black/80 backdrop-blur-sm">
        <div className="flex items-center gap-6">
          <div 
            className="w-16 h-16 bg-cyan-400 flex items-center justify-center shadow-[0_0_20px_#00ffff] transform rotate-3"
          >
            <Music className="text-black" size={32} />
          </div>
          <div className="text-center md:text-left mt-4 md:mt-0">
            <h1 className="text-5xl font-black tracking-[0.2em] uppercase leading-none glitch text-white bg-black px-2 mb-2">
              NEON_PULSE.exe
            </h1>
            <p className="text-[12px] uppercase tracking-[0.5em] text-fuchsia-500 font-bold animate-pulse">
              [SYSTEM_STATUS: UNSTABLE]
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 mt-8 md:mt-0">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-fuchsia-500 font-bold tracking-widest mb-1">SCORE_LOG_DATA</span>
            <div className="bg-black border-2 border-cyan-400 px-6 py-2 shadow-[0_0_15px_#00ffff44]">
              <span className="text-4xl font-digital text-cyan-400 glitch leading-none">
                {score.toString().padStart(6, '0')}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Stats Section */}
        <div className="hidden lg:block lg:col-span-3 space-y-12">
          <section className="space-y-6">
            <h3 className="text-xs uppercase tracking-[0.4em] text-fuchsia-500 font-black border-l-4 border-fuchsia-500 pl-4">INPUT_MAPPINGS</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] p-4 bg-zinc-950 border border-cyan-400/30 group hover:border-cyan-400 transition-colors">
                <span className="text-cyan-800 group-hover:text-cyan-400 transition-colors">NAVI_HEAD</span>
                <span className="font-mono text-white bg-cyan-950 px-2 underline">ARROWS_KEYS</span>
              </div>
              <div className="flex items-center justify-between text-[10px] p-4 bg-zinc-950 border border-cyan-400/30 group hover:border-cyan-400 transition-colors">
                <span className="text-cyan-800 group-hover:text-cyan-400 transition-colors">HOLD_EXECUTION</span>
                <span className="font-mono text-white bg-cyan-950 px-2 underline">SPACE_BAR</span>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-xs uppercase tracking-[0.4em] text-fuchsia-500 font-black border-l-4 border-fuchsia-500 pl-4">CORE_FREQUENCIES</h3>
            <div 
              className="p-8 border-2 border-fuchsia-500/20 bg-fuchsia-500/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-fuchsia-500/50 animate-glitch-anim-2" />
              <p className="text-xs text-white leading-relaxed font-digital opacity-70">
                THE GRID REQUIRES NOURISHMENT. CONSUME THE RED NODES. MAINTAIN SYNCHRONIZATION OR FACE TOTAL SYSTEM CORRUPTION.
              </p>
            </div>
          </section>
        </div>

        {/* Center Game Arena */}
        <div className="lg:col-span-6 flex flex-col items-center gap-16">
          <div className="w-full flex items-center justify-center">
            <SnakeGame onScoreChange={setScore} accentColor="#00ffff" />
          </div>
          
          <div className="w-full max-w-lg">
            <MusicPlayer onTrackChange={setCurrentTrack} />
          </div>
        </div>

        {/* Right Info Section */}
        <div className="hidden lg:block lg:col-span-3 space-y-12">
          <section className="space-y-6">
            <h3 className="text-xs uppercase tracking-[0.4em] text-fuchsia-500 font-black border-l-4 border-fuchsia-500 pl-4">GHOST_RECORDS</h3>
            <div className="space-y-1">
              {[
                { name: 'X_RAY', score: 1240 },
                { name: 'ZERO_NULL', score: 980 },
                { name: 'F_L_U_X', score: 850 },
              ].map((user, i) => (
                <div key={i} className="flex items-center gap-4 p-4 group cursor-pointer bg-zinc-950/40 border border-white/5 hover:border-fuchsia-500/50 transition-all">
                  <div className="text-[12px] font-black text-fuchsia-500">
                    0{i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white underline">{user.name}</span>
                      <span className="text-[14px] font-digital text-cyan-400 group-hover:glitch transition-all">{user.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="p-8 bg-cyan-900/10 border-2 border-cyan-400/20 space-y-6 relative overflow-hidden">
             <div className="absolute -right-4 -top-4 opacity-10">
               <Headphones size={80} className="text-cyan-400" />
             </div>
             <h4 className="text-xs font-black tracking-widest text-cyan-400">AUDIO_OVERRIDE_ENABLED</h4>
             <p className="text-[10px] text-cyan-800 leading-relaxed uppercase">
               SYSTEM IS SENSING EXTERNAL ACOUSTIC VIBRATIONS. GRID COLLISION PHYSICS RECALIBRATED TO CURRENT BPM.
             </p>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-16 px-8 flex flex-col items-center gap-6 text-zinc-800 border-t-2 border-cyan-400/20 mt-24 bg-black">
        <div className="flex items-center gap-12">
          <Gamepad2 size={24} className="hover:text-cyan-400 transition-colors cursor-pointer" />
          <span className="text-[12px] font-black uppercase tracking-[0.8em] text-zinc-500">CONSUME_OR_DIE</span>
          <Headphones size={24} className="hover:text-fuchsia-500 transition-colors cursor-pointer" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[1em] opacity-30">
          [VOID_VOID_VOID]
        </p>
      </footer>
    </div>
  );
}
