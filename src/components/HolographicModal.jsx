import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Cpu, Sparkles } from 'lucide-react';
import soundEngine from '../audio/SoundEngine';

export default function HolographicModal({ tablet, onClose }) {
  if (!tablet) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="relative max-w-xl w-full glass-panel-cyan rounded-2xl p-6 sm:p-8 border border-cyan-400/40 shadow-[0_0_50px_rgba(6,182,212,0.3)] text-slate-100 overflow-hidden"
        >
          {/* Holographic grid overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

          {/* Top Hologram bar */}
          <div className="flex items-center justify-between border-b border-cyan-500/30 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                <BookOpen size={20} className="animate-pulse" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400 font-semibold">
                  Holographic Codex Entry #{tablet.id}
                </span>
                <h3 className="font-cinzel text-xl font-bold text-cyan-100">{tablet.title}</h3>
              </div>
            </div>
            <button
              onClick={() => {
                soundEngine.playCrystalChime(600);
                onClose();
              }}
              data-interactive="true"
              className="rounded-full p-2 text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/20 transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Glyph Symbol */}
          <div className="flex justify-center my-4">
            <div className="h-16 w-16 rounded-full border-2 border-cyan-400/60 bg-cyan-950/60 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(45,212,191,0.5)] animate-pulse">
              {tablet.rune}
            </div>
          </div>

          {/* Lore Body */}
          <div className="space-y-4 font-outfit text-sm text-slate-200 leading-relaxed">
            <p className="border-l-2 border-cyan-400 pl-3 italic text-cyan-200/90 font-cinzel">
              "{tablet.quote}"
            </p>
            <p className="text-slate-300">{tablet.description}</p>
          </div>

          {/* Tech Metadata Footer */}
          <div className="mt-8 pt-4 border-t border-cyan-500/20 flex items-center justify-between text-xs font-mono text-cyan-400/80">
            <span className="flex items-center gap-1">
              <Sparkles size={12} /> Status: Decrypted
            </span>
            <span className="uppercase tracking-widest">Age: ~12,500 Years BP</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
