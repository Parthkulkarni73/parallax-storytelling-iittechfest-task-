import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import soundEngine from './audio/SoundEngine';
import { useAchievements } from './hooks/useAchievements';

import Cursor from './components/HUD/Cursor';
import Navigation from './components/HUD/Navigation';
import CompassDepthMeter from './components/HUD/CompassDepthMeter';
import AchievementModal from './components/HUD/AchievementModal';
import ParticleCanvas from './components/ParticleCanvas';

import Chapter1Surface from './components/Chapters/Chapter1Surface';
import Chapter2Temple from './components/Chapters/Chapter2Temple';
import Chapter3Library from './components/Chapters/Chapter3Library';
import Chapter4Crystals from './components/Chapters/Chapter4Crystals';
import Chapter5EnergyCore from './components/Chapters/Chapter5EnergyCore';
import Chapter6LostCity from './components/Chapters/Chapter6LostCity';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(1);
  const lenisRef = useRef(null);

  const { activeToast, unlock } = useAchievements();

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Track scroll position
    const handleScroll = () => {
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollHeight <= 0) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / totalScrollHeight));
      setScrollProgress(progress);

      // Determine active chapter based on progress thresholds
      let currentCh = 1;
      if (progress > 0.8) currentCh = 6;
      else if (progress > 0.64) currentCh = 5;
      else if (progress > 0.48) currentCh = 4;
      else if (progress > 0.32) currentCh = 3;
      else if (progress > 0.16) currentCh = 2;
      else currentCh = 1;

      setActiveChapter(currentCh);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  // Update audio soundscape when active chapter changes
  useEffect(() => {
    soundEngine.updateChapterSound(activeChapter);
    if (activeChapter === 1) {
      unlock('surface');
    }
  }, [activeChapter, unlock]);

  const scrollToChapter = (chapterId) => {
    const el = document.getElementById(`chapter-${chapterId}`);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 2 });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05070B] text-slate-100 overflow-x-hidden">
      {/* Custom Glow Cursor */}
      <Cursor />

      {/* Reactive Particle Layer */}
      <ParticleCanvas chapter={activeChapter} />

      {/* HUD Overlay Components */}
      <Navigation activeChapter={activeChapter} scrollToChapter={scrollToChapter} />
      <CompassDepthMeter progress={scrollProgress} currentChapter={activeChapter} />
      <AchievementModal toast={activeToast} />

      {/* Main Parallax Storytelling Chapters */}
      <main className="relative z-10">
        <Chapter1Surface scrollProgress={scrollProgress} />
        <Chapter2Temple scrollProgress={scrollProgress} unlockAchievement={unlock} />
        <Chapter3Library scrollProgress={scrollProgress} unlockAchievement={unlock} />
        <Chapter4Crystals scrollProgress={scrollProgress} unlockAchievement={unlock} />
        <Chapter5EnergyCore scrollProgress={scrollProgress} unlockAchievement={unlock} />
        <Chapter6LostCity scrollProgress={scrollProgress} unlockAchievement={unlock} scrollToChapter={scrollToChapter} />
      </main>
    </div>
  );
}
