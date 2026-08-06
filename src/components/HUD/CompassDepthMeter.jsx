import React from 'react';
import { Compass, MapPin, ChevronDown } from 'lucide-react';

export default function CompassDepthMeter({ progress = 0, currentChapter = 1 }) {
  // Depth mapped from 0m to -5000m
  const depth = Math.round(progress * 5000);
  const rotation = progress * 360;

  const chapterNames = {
    1: 'The Surface',
    2: 'The Forgotten Temple',
    3: 'Hall of Knowledge',
    4: 'Crystal Cavern',
    5: 'Ancient Energy Core',
    6: 'The Lost City',
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-4">
      {/* Ancient Rotating Compass */}
      <div className="glass-panel relative flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/30 p-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
        <Compass
          size={36}
          className="text-amber-400/90 transition-transform duration-300 ease-out"
          style={{ transform: `rotate(${rotation}deg)` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#2dd4bf]" />
        </div>
      </div>

      {/* Depth Meter Readout */}
      <div className="glass-panel flex flex-col justify-center rounded-xl border border-slate-700/60 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <MapPin size={13} className="text-amber-400 animate-bounce" />
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Depth Level
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-xl font-bold tracking-tight text-amber-400 text-glow-gold">
            -{depth.toLocaleString()}m
          </span>
          <span className="text-[11px] text-cyan-300 font-cinzel tracking-wider">
            {chapterNames[currentChapter] || 'Exploring'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-1.5 h-1 w-36 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-teal-400 to-violet-500 transition-all duration-300 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
