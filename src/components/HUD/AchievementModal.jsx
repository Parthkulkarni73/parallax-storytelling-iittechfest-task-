import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';

export default function AchievementModal({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-4 rounded-xl border border-amber-400/40 bg-slate-900/90 p-4 shadow-[0_0_30px_rgba(245,158,11,0.3)] backdrop-blur-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-2xl text-slate-950 shadow-inner">
            {toast.icon}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <Sparkles size={12} className="animate-spin" />
              <span>Achievement Unlocked</span>
            </div>
            <h4 className="font-cinzel text-base font-bold text-white">{toast.title}</h4>
            <p className="text-xs text-slate-300">{toast.desc}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
