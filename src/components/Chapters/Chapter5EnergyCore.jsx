import React, { useEffect, useRef } from 'react';
import { Zap, Sparkles, Activity } from 'lucide-react';

export default function Chapter5EnergyCore({ scrollProgress = 0, unlockAchievement }) {
  const arcCanvasRef = useRef(null);

  const chapterLocalProgress = Math.min(1, Math.max(0, (scrollProgress - 0.64) / 0.16));
  
  // Ring rotations driven by scroll position
  const ring1Rotation = scrollProgress * 720;
  const ring2Rotation = -scrollProgress * 1080;
  const ring3Rotation = scrollProgress * 1440;

  useEffect(() => {
    if (chapterLocalProgress > 0.3 && unlockAchievement) {
      unlockAchievement('core');
    }
  }, [chapterLocalProgress, unlockAchievement]);

  // Electric arc animation canvas
  useEffect(() => {
    const canvas = arcCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw 3 random lightning bolt arcs from core center
      for (let arc = 0; arc < 3; arc++) {
        if (Math.random() < 0.7) {
          const angle = Math.random() * Math.PI * 2;
          const length = 100 + Math.random() * 180;
          let currentX = centerX;
          let currentY = centerY;

          ctx.save();
          ctx.strokeStyle = Math.random() > 0.5 ? '#8B5CF6' : '#2DD4BF';
          ctx.lineWidth = Math.random() * 2.5 + 1;
          ctx.shadowColor = '#C084FC';
          ctx.shadowBlur = 15;
          ctx.beginPath();
          ctx.moveTo(currentX, currentY);

          const steps = 6;
          for (let step = 0; step < steps; step++) {
            const stepLen = length / steps;
            currentX += Math.cos(angle) * stepLen + (Math.random() - 0.5) * 30;
            currentY += Math.sin(angle) * stepLen + (Math.random() - 0.5) * 30;
            ctx.lineTo(currentX, currentY);
          }
          ctx.stroke();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="chapter-5" className="relative h-[200vh] w-full overflow-hidden bg-[#070414]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* ELECTRIC ARC CANVAS */}
        <canvas ref={arcCanvasRef} className="absolute inset-0 z-10 pointer-events-none mix-blend-screen" />

        {/* CORE GLOW PULSE BACKGROUND */}
        <div className="absolute h-96 w-96 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 opacity-30 blur-[120px] animate-pulse" />

        {/* CONCENTRIC ROTATING MECHANICAL ENERGY RINGS */}
        <div className="relative z-20 flex items-center justify-center pointer-events-none">
          
          {/* Ring 1 (Outer Ring) */}
          <div
            className="absolute h-[480px] w-[480px] rounded-full border-4 border-dashed border-violet-500/50 shadow-[0_0_50px_rgba(139,92,246,0.4)] transition-transform duration-75 ease-out"
            style={{ transform: `rotate(${ring1Rotation}deg)` }}
          />

          {/* Ring 2 (Middle Ring) */}
          <div
            className="absolute h-[340px] w-[340px] rounded-full border-4 border-cyan-400/60 border-t-transparent border-b-transparent shadow-[0_0_40px_rgba(45,212,191,0.5)] transition-transform duration-75 ease-out"
            style={{ transform: `rotate(${ring2Rotation}deg)` }}
          />

          {/* Ring 3 (Inner Ring) */}
          <div
            className="absolute h-[220px] w-[220px] rounded-full border-2 border-fuchsia-400/70 border-l-transparent transition-transform duration-75 ease-out"
            style={{ transform: `rotate(${ring3Rotation}deg)` }}
          />

          {/* Core Orb Center */}
          <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-cyan-300 via-violet-400 to-amber-200 shadow-[0_0_80px_#2dd4bf] animate-pulse flex items-center justify-center">
            <Zap size={36} className="text-slate-950 animate-bounce" />
          </div>
        </div>

        {/* FLOATING ANTI-GRAVITY MONOLITHS */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="absolute top-1/4 left-16 h-32 w-12 bg-gradient-to-b from-slate-900 to-violet-950 border border-violet-500/40 rounded-lg shadow-2xl animate-float" />
          <div className="absolute bottom-1/4 right-20 h-40 w-14 bg-gradient-to-b from-slate-900 to-cyan-950 border border-cyan-500/40 rounded-lg shadow-2xl animate-float-reverse" />
        </div>

        {/* NARRATIVE HEADER */}
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-between p-8 text-center pointer-events-none">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-950/70 px-4 py-1.5 backdrop-blur-md mt-16 pointer-events-auto">
            <Activity size={14} className="text-violet-400 animate-spin" />
            <span className="font-mono text-xs uppercase tracking-widest text-violet-300">
              Chapter V — The Ancient Energy Core
            </span>
          </div>

          <div className="mb-20 max-w-xl">
            <h2 className="font-cinzel text-3xl font-bold tracking-tight text-violet-100 sm:text-5xl text-glow-purple">
              Heart of the Lost Empire
            </h2>
            <p className="mt-4 font-outfit text-sm text-violet-200/80">
              Magnetic levitation rings rotate in harmonic synchrony, providing endless geo-thermal power to the city resting below.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
