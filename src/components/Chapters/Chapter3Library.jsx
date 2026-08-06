import React, { useState, useEffect } from 'react';
import soundEngine from '../../audio/SoundEngine';
import HolographicModal from '../HolographicModal';
import { BookOpen, Sparkles, Eye } from 'lucide-react';

const TABLETS = [
  {
    id: 1,
    title: 'The Great Convergence',
    rune: 'ᚠ',
    quote: 'Before the stars aligned, the Earth bled golden light.',
    description: 'Ancient archives record a catastrophic celestial event that forced humanity to retreat into subsurface monoliths powered by clean geo-kinetic cores.',
  },
  {
    id: 2,
    title: 'Architrave of Crystal',
    rune: 'ᚢ',
    quote: 'Resonance is the key to eternal memory.',
    description: 'The scholars discovered that naturally growing piezo-crystals could encode quantum visual memories for tens of thousands of solar years.',
  },
  {
    id: 3,
    title: 'Engineers of Perpetual Motion',
    rune: 'ᚦ',
    quote: 'Movement without end, power without decay.',
    description: 'Concentric magnetic levitation rings at the Earth core stabilized gravity fluctuations and supplied infinite luminescent power to the subterranean city.',
  },
  {
    id: 4,
    title: 'The Eternal Slumber',
    rune: 'ᚨ',
    quote: 'We rest until the surface recovers its breath.',
    description: 'When atmospheric toxicity peaked, the population entered suspended stasis awaiting the return of surface explorers carrying the key of rebirth.',
  },
];

export default function Chapter3Library({ scrollProgress = 0, unlockAchievement }) {
  const [activeTablet, setActiveTablet] = useState(null);

  const chapterLocalProgress = Math.min(1, Math.max(0, (scrollProgress - 0.32) / 0.16));
  // Awakening wall illumination opacity
  const wallIllumination = Math.min(0.9, chapterLocalProgress * 1.2);

  useEffect(() => {
    if (chapterLocalProgress > 0.3 && unlockAchievement) {
      unlockAchievement('library');
    }
  }, [chapterLocalProgress, unlockAchievement]);

  return (
    <section id="chapter-3" className="relative h-[200vh] w-full overflow-hidden bg-[#040914]">
      {/* Sticky Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between p-6 sm:p-12">
        
        {/* ILLUMINATED AWAKENING WALL GLYPH BACKGROUND */}
        <div
          className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
          style={{ opacity: wallIllumination }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1329] via-[#08152e] to-[#040914]" />
          
          {/* Wall Runes Matrix SVG */}
          <svg className="absolute inset-0 w-full h-full text-cyan-400/20" viewBox="0 0 1000 600" fill="currentColor">
            <text x="10%" y="20%" fontSize="40" className="font-mono animate-pulse">ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ</text>
            <text x="75%" y="30%" fontSize="40" className="font-mono animate-pulse">ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ</text>
            <text x="20%" y="80%" fontSize="40" className="font-mono animate-pulse">ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ</text>
            <text x="65%" y="75%" fontSize="40" className="font-mono animate-pulse">ᛖ ᛗ ᛚ ᛝ ᛟ ᛞ</text>
          </svg>
        </div>

        {/* TOP TITLE HEADER */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-950/60 px-4 py-1.5 backdrop-blur-md mb-3">
            <Sparkles size={14} className="text-cyan-400" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Chapter III — Hall of Knowledge
            </span>
          </div>

          <h2 className="font-cinzel text-3xl font-bold tracking-tight text-cyan-100 sm:text-5xl text-glow-cyan">
            Subterranean Library
          </h2>

          <p className="mt-2 font-outfit text-sm text-cyan-200/80">
            Hover over floating stone tablets to awaken ancient runes. Click to decrypt holographic codex archives.
          </p>
        </div>

        {/* FLOATING STONE TABLETS GRID */}
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto my-auto w-full">
          {TABLETS.map((tab, idx) => (
            <div
              key={tab.id}
              onClick={() => {
                soundEngine.playCrystalChime(700 + idx * 120);
                setActiveTablet(tab);
              }}
              data-interactive="true"
              className={`glass-panel-cyan group relative cursor-pointer rounded-2xl p-6 border border-cyan-500/30 transition-all duration-500 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(6,182,212,0.4)] ${
                idx % 2 === 0 ? 'animate-float' : 'animate-float-reverse'
              }`}
            >
              {/* Floating Rune Symbol */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-950/80 border border-cyan-400/50 text-cyan-300 text-3xl mb-4 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                {tab.rune}
              </div>

              <h3 className="font-cinzel text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                {tab.title}
              </h3>

              <p className="mt-2 font-outfit text-xs text-slate-400 line-clamp-2">
                {tab.quote}
              </p>

              <div className="mt-4 flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase text-cyan-400 group-hover:underline">
                <Eye size={12} /> Decrypt Hologram
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM INSTRUCTION */}
        <div className="relative z-20 text-center font-mono text-xs text-cyan-400/70 uppercase tracking-widest">
          ⚡ Subterranean Temple Awakened ({Math.round(wallIllumination * 100)}%)
        </div>

        {/* HOLOGRAPHIC MODAL POPUP */}
        {activeTablet && (
          <HolographicModal tablet={activeTablet} onClose={() => setActiveTablet(null)} />
        )}

      </div>
    </section>
  );
}
