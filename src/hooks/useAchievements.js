import { useState, useCallback } from 'react';
import soundEngine from '../audio/SoundEngine';
import confetti from 'canvas-confetti';

const INITIAL_ACHIEVEMENTS = [
  { id: 'surface', title: 'First Descent', desc: 'Began the voyage into the unknown', icon: '⛰️', unlocked: false },
  { id: 'temple', title: 'Gate Keeper', desc: 'Opened the ancient stone gates', icon: '🏛️', unlocked: false },
  { id: 'library', title: 'Seeker of Wisdom', desc: 'Unlocked subterranean stone tablets', icon: '📜', unlocked: false },
  { id: 'crystal', title: 'Crystal Attuned', desc: 'Harmonized with luminescent crystal resonance', icon: '💎', unlocked: false },
  { id: 'core', title: 'Core Igniter', desc: 'Witnessed the perpetual motion of the ancient energy core', icon: '⚡', unlocked: false },
  { id: 'city', title: 'Master Explorer', desc: 'Discovered the lost underground city', icon: '🏙️', unlocked: false },
];

export function useAchievements() {
  const [achievements, setAchievements] = useState(INITIAL_ACHIEVEMENTS);
  const [activeToast, setActiveToast] = useState(null);

  const unlock = useCallback((id) => {
    setAchievements((prev) => {
      const item = prev.find((a) => a.id === id);
      if (!item || item.unlocked) return prev;

      // Play audio chime
      soundEngine.playAchievementSFX();

      // Trigger slight gold confetti burst for grand achievements
      if (id === 'city') {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#2DD4BF', '#67E8F9', '#D4AF37'],
        });
      }

      const updatedItem = { ...item, unlocked: true };
      setActiveToast(updatedItem);

      // Auto dismiss toast after 4 seconds
      setTimeout(() => {
        setActiveToast(null);
      }, 4500);

      return prev.map((a) => (a.id === id ? updatedItem : a));
    });
  }, []);

  return { achievements, activeToast, unlock };
}
