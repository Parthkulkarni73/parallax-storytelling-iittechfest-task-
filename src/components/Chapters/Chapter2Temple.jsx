import React, { useEffect, useState } from 'react';
import soundEngine from '../../audio/SoundEngine';
import { Flame, Shield, Sparkles } from 'lucide-react';

export default function Chapter2Temple({ scrollProgress = 0, unlockAchievement }) {
  // Gate separation progress (0 to 1) based on scroll (approx 0.16 to 0.32)
  const chapterLocalProgress = Math.min(1, Math.max(0, (scrollProgress - 0.16) / 0.16));
  const gateOffset = chapterLocalProgress * 140; // Pixels left and right for giant stone doors
  const cameraShake = chapterLocalProgress > 0.1 && chapterLocalProgress < 0.95 ? Math.sin(chapterLocalProgress * 40) * 3 : 0;

  useEffect(() => {
    if (chapterLocalProgress > 0.3 && unlockAchievement) {
      unlockAchievement('temple');
    }
    if (chapterLocalProgress > 0.1 && chapterLocalProgress < 0.25) {
      soundEngine.playStoneRumble();
    }
  }, [chapterLocalProgress, unlockAchievement]);

  return (
    <section id="chapter-2" className="relative h-[200vh] w-full overflow-hidden bg-[#0a0705]">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden transition-transform duration-100"
        style={{ transform: `translate3d(0, ${cameraShake}px, 0)` }}
      >
        
        {/* VOLUMETRIC LIGHT RAYS */}
        <div className="absolute top-0 left-1/4 h-[80vh] w-48 light-ray rotate-12 opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/3 h-[90vh] w-64 light-ray -rotate-12 opacity-40 pointer-events-none" />

        {/* BACKGROUND TEMPLE WALL & STONE RELIEF CARVINGS */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070b] via-[#120d09] to-[#080503] flex items-center justify-center opacity-90">
          <svg className="w-full h-full opacity-10 text-amber-500" viewBox="0 0 1000 600" fill="currentColor">
            {/* Ancient Glyph Patterns */}
            <circle cx="500" cy="300" r="220" stroke="currentColor" strokeWidth="4" fill="none" />
            <polygon points="500,100 680,400 320,400" stroke="currentColor" strokeWidth="3" fill="none" />
            <rect x="420" y="220" width="160" height="160" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* BROKEN ANCIENT PILLARS & VINES (SIDE FOREGROUND) */}
        <div className="absolute inset-0 pointer-events-none flex justify-between px-4 sm:px-16">
          {/* Left Pillar */}
          <div className="relative w-24 sm:w-40 h-full bg-gradient-to-r from-stone-900 via-stone-800 to-stone-950 border-r-4 border-amber-900/40 shadow-2xl flex flex-col justify-between py-12">
            <div className="h-12 w-full bg-amber-950/60 border-y border-amber-600/30" />
            {/* Hanging Vine SVG */}
            <svg className="w-12 h-48 text-emerald-900/80 fill-current absolute top-20 left-4" viewBox="0 0 50 200">
              <path d="M10,0 Q30,50 10,100 T10,200 Q40,150 20,50 Z" />
            </svg>
            <div className="h-16 w-full bg-amber-950/80 border-y border-amber-600/40" />
          </div>

          {/* Right Pillar */}
          <div className="relative w-24 sm:w-40 h-full bg-gradient-to-l from-stone-900 via-stone-800 to-stone-950 border-l-4 border-amber-900/40 shadow-2xl flex flex-col justify-between py-12">
            <div className="h-12 w-full bg-amber-950/60 border-y border-amber-600/30" />
            <svg className="w-12 h-56 text-emerald-900/80 fill-current absolute top-32 right-4" viewBox="0 0 50 200">
              <path d="M40,0 Q10,50 40,100 T30,200 Q0,150 30,50 Z" />
            </svg>
            <div className="h-16 w-full bg-amber-950/80 border-y border-amber-600/40" />
          </div>
        </div>

        {/* GLOWING FLICKERING TORCHES */}
        <div className="absolute top-1/3 left-32 sm:left-48 flex flex-col items-center z-20">
          <div className="relative flex items-center justify-center">
            <Flame size={32} className="text-amber-500 animate-pulse drop-shadow-[0_0_20px_#f59e0b]" />
            <div className="absolute h-20 w-20 rounded-full bg-amber-500/20 blur-xl animate-ping" />
          </div>
          <div className="h-24 w-3 bg-stone-800 border-x border-stone-600" />
        </div>

        <div className="absolute top-1/3 right-32 sm:right-48 flex flex-col items-center z-20">
          <div className="relative flex items-center justify-center">
            <Flame size={32} className="text-amber-500 animate-pulse drop-shadow-[0_0_20px_#f59e0b]" />
            <div className="absolute h-20 w-20 rounded-full bg-amber-500/20 blur-xl animate-ping" />
          </div>
          <div className="h-24 w-3 bg-stone-800 border-x border-stone-600" />
        </div>

        {/* GIANT ANCIENT STONE GATE DOORS (PARALLAX SEPARATION ON SCROLL) */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          {/* Left Stone Door */}
          <div
            className="w-1/2 h-full bg-stone-900 border-r-8 border-amber-600/50 shadow-2xl flex flex-col items-end justify-center pr-6 transition-transform duration-75 ease-out"
            style={{ transform: `translateX(${-gateOffset}px)` }}
          >
            <div className="w-48 h-96 border-4 border-amber-700/40 rounded-l-full flex items-center justify-end pr-4">
              <Shield size={48} className="text-amber-500/60" />
            </div>
          </div>

          {/* Right Stone Door */}
          <div
            className="w-1/2 h-full bg-stone-900 border-l-8 border-amber-600/50 shadow-2xl flex flex-col items-start justify-center pl-6 transition-transform duration-75 ease-out"
            style={{ transform: `translateX(${gateOffset}px)` }}
          >
            <div className="w-48 h-96 border-4 border-amber-700/40 rounded-r-full flex items-center justify-start pl-4">
              <Shield size={48} className="text-amber-500/60" />
            </div>
          </div>
        </div>

        {/* CHAPTER TEXT NARRATIVE */}
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-stone-950/80 px-4 py-1.5 backdrop-blur-md mb-4">
            <Sparkles size={14} className="text-amber-400" />
            <span className="font-mono text-xs uppercase tracking-widest text-amber-300">
              Chapter II — The Forgotten Temple
            </span>
          </div>

          <h2 className="font-cinzel text-3xl font-bold tracking-tight text-amber-100 sm:text-5xl text-glow-gold max-w-2xl">
            The Ancient Gates Awakening
          </h2>

          <p className="mt-4 font-outfit text-base text-stone-300 max-w-xl">
            Beneath thousands of metric tons of sacred soil, stone doors carved by forgotten artisans vibrate as your presence breaks centuries of silence.
          </p>

          <div className="mt-6 font-mono text-xs text-amber-400/90 uppercase tracking-widest animate-pulse">
            {chapterLocalProgress > 0.8 ? '✓ Gate Fully Unlocked' : '⚡ Keep Scrolling to Unseal Gate'}
          </div>
        </div>

      </div>
    </section>
  );
}
