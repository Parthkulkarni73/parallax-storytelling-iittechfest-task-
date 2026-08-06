import React, { useState } from 'react';
import soundEngine from '../../audio/SoundEngine';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundController({ activeChapter }) {
  const [isMuted, setIsMuted] = useState(soundEngine.isMuted);

  const handleToggle = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  return (
    <button
      onClick={handleToggle}
      className="glass-panel-amber group relative flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium tracking-wider text-amber-300 transition-all duration-300 hover:scale-105 hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]"
      title="Toggle Ambient Audio"
      data-interactive="true"
    >
      {isMuted ? (
        <VolumeX size={16} className="text-slate-400 group-hover:text-amber-400" />
      ) : (
        <Volume2 size={16} className="animate-pulse text-amber-400" />
      )}
      
      <span className="hidden sm:inline font-mono uppercase text-[11px]">
        {isMuted ? 'Muted' : 'Audio Live'}
      </span>

      {/* Animated Equalizer Visualizer Bars */}
      {!isMuted && (
        <div className="flex items-end gap-0.5 h-3 ml-1">
          <span className="w-0.5 bg-amber-400 animate-[bounce_1s_infinite_100ms] h-full" />
          <span className="w-0.5 bg-amber-300 animate-[bounce_1s_infinite_300ms] h-2/3" />
          <span className="w-0.5 bg-teal-400 animate-[bounce_1s_infinite_200ms] h-5/6" />
        </div>
      )}
    </button>
  );
}
