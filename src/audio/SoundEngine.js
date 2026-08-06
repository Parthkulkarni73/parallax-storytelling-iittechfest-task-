// Web Audio API Procedural Sound Engine for Chronicles of the Lost Civilization

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = true; // Muted by default until user interacts
    this.masterGain = null;
    this.ambientNodes = [];
    this.currentChapter = 1;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.4, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  toggleMute() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : 0.4;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.1);
    }
    
    if (!this.isMuted) {
      this.updateChapterSound(this.currentChapter);
    }
    return this.isMuted;
  }

  // Update soundscape when user scrolls to a new chapter
  updateChapterSound(chapterNumber) {
    this.currentChapter = chapterNumber;
    if (this.isMuted || !this.ctx) return;

    // Stop previous ambient sounds smoothly
    this.stopAmbient();

    switch (chapterNumber) {
      case 1:
        // Surface: Soft warm drone & gentle wind simulation
        this.createWindDrone(110, 0.15);
        break;
      case 2:
        // Temple: Low subterranean rumble & mysterious drone
        this.createDeepDrone(55, 0.25);
        break;
      case 3:
        // Library: Mystical atmospheric harmonic pads
        this.createHarmonicPad([110, 164.81, 220], 0.2);
        break;
      case 4:
        // Crystals: Ethereal high harmonic crystalline resonance
        this.createCrystalAmbiance(440, 0.2);
        break;
      case 5:
        // Energy Core: Pulsing electric synthesizer soundscape
        this.createEnergyCorePulse(73.42, 0.25);
        break;
      case 6:
        // Lost City: Glorious golden harmonic crescendo
        this.createHarmonicPad([130.81, 164.81, 196.00, 261.63], 0.3);
        break;
      default:
        break;
    }
  }

  stopAmbient() {
    this.ambientNodes.forEach(node => {
      try {
        if (node.gain) {
          node.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5);
          setTimeout(() => node.stop && node.stop(), 600);
        }
      } catch (e) {
        // ignore
      }
    });
    this.ambientNodes = [];
  }

  // Sound FX: Crystal Chime when hovering/clicking crystals
  playCrystalChime(freq = 880) {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    // Add harmonic overtone
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2.5, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.8);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc2.start();
    osc.stop(this.ctx.currentTime + 1.8);
    osc2.stop(this.ctx.currentTime + 1.8);
  }

  // Sound FX: Water Drip in Temple/Crystals
  playWaterDrip() {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const startFreq = 1200 + Math.random() * 400;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime( startFreq * 0.4, this.ctx.currentTime + 0.12 );

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  // Sound FX: Low Stone Gate Rumble
  playStoneRumble() {
    if (this.isMuted || !this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 1.5;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(120, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
  }

  // Sound FX: Achievement Unlocked Chime
  playAchievementSFX() {
    if (this.isMuted || !this.ctx) return;
    const notes = [440, 554.37, 659.25, 880]; // A major arpeggio
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0, this.ctx.currentTime + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + idx * 0.08 + 1.0);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(this.ctx.currentTime + idx * 0.08);
      osc.stop(this.ctx.currentTime + idx * 0.08 + 1.0);
    });
  }

  // Helper Ambiance Creators
  createWindDrone(baseFreq, maxGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(maxGain, this.ctx.currentTime + 1);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    this.ambientNodes.push({ osc, gain, stop: () => osc.stop() });
  }

  createDeepDrone(baseFreq, maxGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(150, this.ctx.currentTime);

    osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(maxGain, this.ctx.currentTime + 1.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    this.ambientNodes.push({ osc, gain, stop: () => osc.stop() });
  }

  createHarmonicPad(freqs, maxGain) {
    freqs.forEach(freq => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(maxGain / freqs.length, this.ctx.currentTime + 2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.ambientNodes.push({ osc, gain, stop: () => osc.stop() });
    });
  }

  createCrystalAmbiance(baseFreq, maxGain) {
    [baseFreq, baseFreq * 1.5, baseFreq * 2.01].forEach(freq => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(maxGain / 3, this.ctx.currentTime + 2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.ambientNodes.push({ osc, gain, stop: () => osc.stop() });
    });
  }

  createEnergyCorePulse(baseFreq, maxGain) {
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(2, this.ctx.currentTime); // 2Hz pulse rate
    lfoGain.gain.setValueAtTime(20, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(maxGain, this.ctx.currentTime + 1.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    lfo.start();
    this.ambientNodes.push({ osc, lfo, gain, stop: () => { osc.stop(); lfo.stop(); } });
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
