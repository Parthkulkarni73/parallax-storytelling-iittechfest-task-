import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, RotateCcw, Award } from 'lucide-react';
import soundEngine from '../../audio/SoundEngine';

export default function Chapter6LostCity({ scrollProgress = 0, unlockAchievement, scrollToChapter }) {
  const chapterLocalProgress = Math.min(1, Math.max(0, (scrollProgress - 0.8) / 0.2));
  
  // Camera zoom-out scale: 1.3 down to 1.0
  const cameraZoom = 1.3 - chapterLocalProgress * 0.3;
  // Fog dissipation
  const fogOpacity = Math.max(0, 0.8 - chapterLocalProgress * 0.9);

  useEffect(() => {
    if (chapterLocalProgress > 0.4 && unlockAchievement) {
      unlockAchievement('city');
    }
  }, [chapterLocalProgress, unlockAchievement]);

  return (
    <section id="chapter-6" className="relative h-[220vh] w-full overflow-hidden bg-[#040810]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between p-6 sm:p-12">
        
        {/* UNDERGROUND METROPOLIS CITY SILHOUETTE & ILLUMINATED BUILDINGS */}
        <div
          className="absolute inset-0 transition-transform duration-100 ease-out pointer-events-none"
          style={{ transform: `scale(${cameraZoom})` }}
        >
          {/* Background Golden Bioluminescent Sky Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080d1a] via-[#0d1629] to-[#121c2e]" />

          {/* FOG LAYER (DISSIPATES ON SCROLL) */}
          <div
            className="absolute inset-0 bg-slate-950 transition-opacity duration-500 pointer-events-none"
            style={{ opacity: fogOpacity }}
          />

          {/* UNDERGROUND CITY BUILDINGS SVG */}
          <div className="absolute bottom-0 inset-x-0 h-[65vh]">
            <svg viewBox="0 0 1440 600" className="w-full h-full text-slate-900 fill-current">
              {/* Distant Towers */}
              <rect x="100" y="200" width="80" height="400" className="text-slate-900" />
              <rect x="220" y="150" width="120" height="450" className="text-slate-950" />
              <polygon points="220,150 280,70 340,150" className="text-amber-900/60" />

              {/* Center Pyramid Monolith */}
              <polygon points="720,80 920,500 520,500" className="text-slate-950" />
              <polygon points="720,80 720,500 920,500" className="text-amber-900/30" />

              {/* Right Towers */}
              <rect x="1100" y="180" width="100" height="420" className="text-slate-900" />
              <rect x="1250" y="240" width="90" height="360" className="text-slate-950" />
            </svg>

            {/* ILLUMINATED BUILDING WINDOW LIGHTS & BRIDGES (Light up sequentially based on scroll) */}
            <div
              className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
              style={{ opacity: chapterLocalProgress }}
            >
              {/* Ancient Reconnected Energy Bridge SVG */}
              <svg viewBox="0 0 1440 600" className="w-full h-full">
                <line x1="340" y1="280" x2="520" y2="350" stroke="#F59E0B" strokeWidth="4" className="drop-shadow-[0_0_15px_#f59e0b] animate-pulse" />
                <line x1="920" y1="350" x2="1100" y2="280" stroke="#2DD4BF" strokeWidth="4" className="drop-shadow-[0_0_15px_#2dd4bf] animate-pulse" />
              </svg>

              {/* Glowing Spire Orbs */}
              <div className="absolute top-[12%] left-[19.4%] h-6 w-6 rounded-full bg-amber-400 shadow-[0_0_30px_#f59e0b] animate-ping" />
              <div className="absolute top-[13.3%] left-[50%] -translate-x-1/2 h-8 w-8 rounded-full bg-teal-300 shadow-[0_0_40px_#2dd4bf] animate-pulse" />
            </div>
          </div>
        </div>

        {/* TOP CHAPTER BADGE */}
        <div className="relative z-30 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-slate-950/80 px-4 py-1.5 backdrop-blur-md">
            <Sparkles size={14} className="text-amber-400" />
            <span className="font-mono text-xs uppercase tracking-widest text-amber-300">
              Chapter VI — The Lost City
            </span>
          </div>
        </div>

        {/* HERO ENDING NARRATIVE */}
        <div className="relative z-30 max-w-3xl mx-auto text-center my-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-cinzel text-3xl font-extrabold tracking-tight text-amber-100 sm:text-5xl md:text-6xl text-glow-gold leading-tight">
              "The greatest discoveries belong to those who never stop exploring."
            </h2>

            <p className="mt-6 font-outfit text-base text-slate-300 max-w-xl mx-auto">
              You have descended 5,000 meters into the heart of Earth and unveiled the bioluminescent wonder of a forgotten civilization.
            </p>

            {/* ENDING INTERACTIVE BUTTONS */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => {
                  soundEngine.playCrystalChime(440);
                  scrollToChapter(1);
                }}
                data-interactive="true"
                className="glass-panel-amber group flex items-center gap-2 rounded-full px-6 py-3 font-cinzel text-sm font-bold text-amber-200 transition-all hover:scale-105 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
              >
                <RotateCcw size={16} className="transition-transform group-hover:-rotate-180" />
                Ascend to Surface
              </button>

              <button
                onClick={() => {
                  soundEngine.playCrystalChime(880);
                  scrollToChapter(3);
                }}
                data-interactive="true"
                className="glass-panel-cyan flex items-center gap-2 rounded-full px-6 py-3 font-cinzel text-sm font-bold text-cyan-200 transition-all hover:scale-105 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]"
              >
                <Compass size={16} />
                Explore Codex Library
              </button>
            </div>
          </motion.div>
        </div>

        {/* FOOTER METADATA */}
        <div className="relative z-30 text-center font-mono text-xs text-amber-400/80 uppercase tracking-widest">
          ✨ Chronicle Complete — All 6 Chapters Unsealed
        </div>

      </div>
    </section>
  );
}
