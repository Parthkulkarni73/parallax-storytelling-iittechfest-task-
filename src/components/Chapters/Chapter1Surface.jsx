import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

export default function Chapter1Surface({ scrollProgress = 0 }) {
  // Parallax offsets based on scroll progress (0 to 0.16 approx for Chapter 1)
  const layer1Y = scrollProgress * 150; // Sky
  const layer2Y = scrollProgress * 300; // Clouds
  const layer3Y = scrollProgress * 500; // Mountains
  const layer4Y = scrollProgress * 700; // Trees
  const layer5Y = scrollProgress * 950; // Grass & ground

  // Ground crack opacity and width based on scroll
  const crackProgress = Math.min(1, Math.max(0, (scrollProgress - 0.08) * 12));

  return (
    <section id="chapter-1" className="relative h-[200vh] w-full overflow-hidden bg-slate-950">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* PARALLAX LAYER 1: SKY & SUNRISE GRADIENT */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-amber-900/60 via-amber-700/20 to-slate-950 transition-transform duration-75 ease-out"
          style={{ transform: `translateY(${-layer1Y}px)` }}
        >
          {/* Sunrise Sun Orb */}
          <div className="absolute top-1/4 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-t from-amber-400 to-amber-200 opacity-60 blur-3xl" />
        </div>

        {/* PARALLAX LAYER 2: MOVING CLOUDS & FLYING BIRDS */}
        <div
          className="absolute inset-0 pointer-events-none transition-transform duration-75 ease-out"
          style={{ transform: `translateY(${-layer2Y}px)` }}
        >
          {/* Animated SVG Clouds */}
          <div className="absolute top-12 left-10 w-80 opacity-40 animate-float">
            <svg viewBox="0 0 240 100" fill="currentColor" className="text-amber-200/40">
              <path d="M 30,70 Q 10,70 10,50 Q 10,30 30,30 Q 40,10 70,10 Q 100,10 110,30 Q 130,20 150,40 Q 170,40 170,60 Q 180,70 160,70 Z" />
            </svg>
          </div>
          <div className="absolute top-20 right-16 w-96 opacity-30 animate-float-reverse">
            <svg viewBox="0 0 240 100" fill="currentColor" className="text-amber-100/30">
              <path d="M 20,60 Q 10,40 30,30 Q 50,10 80,20 Q 110,10 130,30 Q 160,20 180,50 Q 190,70 160,70 Z" />
            </svg>
          </div>

          {/* Birds Silhouettes SVG */}
          <div className="absolute top-1/3 right-1/4 flex gap-6 opacity-60 animate-bounce">
            <svg className="h-6 w-8 text-amber-300" viewBox="0 0 50 30" fill="currentColor">
              <path d="M0,15 Q12,0 25,15 Q38,0 50,15 Q35,8 25,20 Q15,8 0,15 Z" />
            </svg>
            <svg className="h-4 w-6 text-amber-300/80 translate-y-3" viewBox="0 0 50 30" fill="currentColor">
              <path d="M0,15 Q12,0 25,15 Q38,0 50,15 Q35,8 25,20 Q15,8 0,15 Z" />
            </svg>
          </div>
        </div>

        {/* PARALLAX LAYER 3: DISTANT MOUNTAINS SILHOUETTE */}
        <div
          className="absolute bottom-0 w-full transition-transform duration-75 ease-out"
          style={{ transform: `translateY(${-layer3Y}px)` }}
        >
          <svg viewBox="0 0 1440 320" className="w-full h-auto text-amber-950/80 fill-current">
            <path d="M0,224L120,192C240,160,480,96,720,128C960,160,1200,288,1320,320L1440,320L1440,320L0,320Z"></path>
          </svg>
        </div>

        {/* PARALLAX LAYER 4: DENSE FOREST & HILLS */}
        <div
          className="absolute bottom-0 w-full transition-transform duration-75 ease-out"
          style={{ transform: `translateY(${-layer4Y}px)` }}
        >
          <svg viewBox="0 0 1440 220" className="w-full h-auto text-[#0f172a] fill-current">
            <path d="M0,128L80,117.3C160,107,320,85,480,106.7C640,128,800,192,960,192C1120,192,1280,128,1360,96L1440,64L1440,320L0,320Z"></path>
          </svg>
        </div>

        {/* PARALLAX LAYER 5: FOREGROUND TALL GRASS & GROUND WITH CRACK ANIMATION */}
        <div
          className="absolute bottom-0 w-full transition-transform duration-75 ease-out"
          style={{ transform: `translateY(${-layer5Y}px)` }}
        >
          {/* Ground Base SVG */}
          <div className="relative w-full">
            <svg viewBox="0 0 1440 160" className="w-full h-auto text-[#05070b] fill-current">
              <path d="M0,64L60,58.7C120,53,240,43,360,58.7C480,75,600,117,720,122.7C840,128,960,96,1080,85.3C1200,75,1320,85,1380,90.7L1440,96L1440,320L0,320Z"></path>
            </svg>

            {/* GROUND CRACK EFFECT SVG (Appears on Scroll) */}
            {crackProgress > 0 && (
              <div
                className="absolute top-12 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300"
                style={{
                  opacity: crackProgress,
                  transform: `translateX(-50%) scale(${0.8 + crackProgress * 0.4})`,
                }}
              >
                <svg width="400" height="120" viewBox="0 0 400 120" fill="none" stroke="#F59E0B" strokeWidth="3" className="drop-shadow-[0_0_15px_#f59e0b]">
                  <path d="M 200 0 L 195 25 L 210 50 L 180 75 L 220 100 L 200 120 M 195 25 L 160 35 M 210 50 L 240 60" />
                </svg>
                <div className="text-center font-mono text-xs text-amber-400 font-bold uppercase tracking-widest mt-2 animate-pulse">
                  ⚡ Earth Fracturing... Descending Underground
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CENTER NARRATIVE HERO TEXT */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
              <Sparkles size={14} className="text-amber-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-amber-300">
                Chapter I — The Surface
              </span>
            </div>

            <h2 className="font-cinzel text-3xl font-extrabold tracking-tight text-amber-100 sm:text-5xl md:text-6xl text-glow-gold leading-tight">
              "Every civilization leaves behind a story."
            </h2>
            
            <p className="mt-4 font-cinzel text-lg italic text-amber-200/80 sm:text-2xl font-light">
              "As explorers, we simply choose to listen."
            </p>

            {/* Scroll Indicator */}
            <div className="mt-12 flex flex-col items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                Scroll to Descend
              </span>
              <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-amber-400/40 p-1">
                <div className="h-2 w-1.5 rounded-full bg-amber-400 animate-bounce" />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
