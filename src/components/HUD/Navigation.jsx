import React from 'react';
import SoundController from './SoundController';
import { Compass, BookOpen, Layers } from 'lucide-react';

const CHAPTERS = [
  { id: 1, label: 'I. Surface', target: '#chapter-1' },
  { id: 2, label: 'II. Temple', target: '#chapter-2' },
  { id: 3, label: 'III. Library', target: '#chapter-3' },
  { id: 4, label: 'IV. Cavern', target: '#chapter-4' },
  { id: 5, label: 'V. Core', target: '#chapter-5' },
  { id: 6, label: 'VI. Lost City', target: '#chapter-6' },
];

export default function Navigation({ activeChapter = 1, scrollToChapter }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4">
      {/* Brand Title */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.5)]">
          <Compass size={20} className="animate-spin-slow" />
        </div>
        <div>
          <h1 className="font-cinzel text-sm font-bold tracking-widest text-amber-200 uppercase sm:text-base">
            Chronicles
          </h1>
          <p className="text-[10px] tracking-widest text-amber-400/80 uppercase font-mono">
            Of The Lost Civilization
          </p>
        </div>
      </div>

      {/* Chapter Shortcut Navigation */}
      <nav className="hidden md:flex items-center gap-1 glass-panel rounded-full px-3 py-1.5 border border-white/10 backdrop-blur-md">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => scrollToChapter(ch.id)}
              data-interactive="true"
              className={`rounded-full px-3 py-1 text-xs font-cinzel transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-amber-500/80 to-amber-600/80 text-white shadow-[0_0_12px_rgba(245,158,11,0.5)]'
                  : 'text-slate-400 hover:text-amber-300 hover:bg-white/5'
              }`}
            >
              {ch.label}
            </button>
          );
        })}
      </nav>

      {/* Audio Controller */}
      <SoundController activeChapter={activeChapter} />
    </header>
  );
}
