import React, { useState, useEffect } from 'react';
import soundEngine from '../../audio/SoundEngine';
import { Gem, Sparkles } from 'lucide-react';

const CRYSTALS = [
  { id: 1, x: '15%', y: '30%', size: 'w-24 h-40', color: 'from-cyan-400 via-teal-500 to-indigo-600', freq: 520 },
  { id: 2, x: '35%', y: '65%', size: 'w-32 h-56', color: 'from-teal-300 via-cyan-400 to-purple-600', freq: 660 },
  { id: 3, x: '65%', y: '25%', size: 'w-28 h-48', color: 'from-purple-400 via-fuchsia-500 to-cyan-600', freq: 780 },
  { id: 4, x: '80%', y: '70%', size: 'w-20 h-36', color: 'from-cyan-300 via-blue-500 to-indigo-700', freq: 880 },
  { id: 5, x: '50%', y: '80%', size: 'w-36 h-60', color: 'from-emerald-300 via-teal-400 to-cyan-700', freq: 980 },
];

export default function Chapter4Crystals({ scrollProgress = 0, unlockAchievement }) {
  const [activeCrystalId, setActiveCrystalId] = useState(null);

  const chapterLocalProgress = Math.min(1, Math.max(0, (scrollProgress - 0.48) / 0.16));
  // Slower parallax factor
  const mistY = scrollProgress * 120;

  useEffect(() => {
    if (chapterLocalProgress > 0.3 && unlockAchievement) {
      unlockAchievement('crystal');
    }
  }, [chapterLocalProgress, unlockAchievement]);

  const handleCrystalInteract = (crystal) => {
    setActiveCrystalId(crystal.id);
    soundEngine.playCrystalChime(crystal.freq);
    setTimeout(() => setActiveCrystalId(null), 1200);
  };

  return (
    <section id="chapter-4" className="relative h-[200vh] w-full overflow-hidden bg-[#030b14]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* ATMOSPHERIC MIST & LIGHT REFRACTION */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#040914] via-[#051726] to-[#0a0718] transition-transform duration-100 ease-out pointer-events-none"
          style={{ transform: `translateY(${-mistY}px)` }}
        >
          <div className="absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-cyan-500/20 blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/3 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px] animate-pulse" />
        </div>

        {/* LIGHT REFRACTION RAYS */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/3 h-full w-40 light-ray-teal rotate-45 opacity-50" />
          <div className="absolute top-0 right-1/4 h-full w-56 light-ray-violet -rotate-45 opacity-40" />
        </div>

        {/* INTERACTIVE LUMINESCENT CRYSTALS */}
        {CRYSTALS.map((c) => {
          const isActive = activeCrystalId === c.id;
          return (
            <div
              key={c.id}
              onClick={() => handleCrystalInteract(c)}
              onMouseEnter={() => handleCrystalInteract(c)}
              data-interactive="true"
              className={`absolute cursor-pointer transition-all duration-500 ease-out group ${c.size}`}
              style={{ left: c.x, top: c.y }}
            >
              {/* Crystal Shard Polygon SVG */}
              <div
                className={`relative w-full h-full bg-gradient-to-t ${c.color} opacity-85 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 ${
                  isActive ? 'scale-125 opacity-100 shadow-[0_0_50px_#2dd4bf]' : 'shadow-[0_0_20px_rgba(45,212,191,0.3)]'
                }`}
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 85% 100%, 15% 100%, 0% 25%)',
                }}
              >
                {/* Crystal Shimmer Reflection */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Glowing Pulse Rings */}
              {isActive && (
                <div className="absolute -inset-4 rounded-full border-2 border-cyan-300 opacity-80 animate-ping pointer-events-none" />
              )}
            </div>
          );
        })}

        {/* NARRATIVE HEADER */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-950/60 px-4 py-1.5 backdrop-blur-md mb-4 pointer-events-auto">
            <Sparkles size={14} className="text-teal-300" />
            <span className="font-mono text-xs uppercase tracking-widest text-teal-200">
              Chapter IV — Crystal Cavern
            </span>
          </div>

          <h2 className="font-cinzel text-3xl font-bold tracking-tight text-cyan-100 sm:text-5xl text-glow-cyan max-w-2xl">
            Luminescent Crystal Resonance
          </h2>

          <p className="mt-4 font-outfit text-base text-cyan-200/80 max-w-xl">
            Hover over or click the luminescent piezo-crystals to tune into the ancient subterranean harmonic resonance.
          </p>
        </div>

      </div>
    </section>
  );
}
