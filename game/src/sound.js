// sound.js — tiny synthesized sounds via WebAudio, no audio files.
// A short blip per keypress, a two-note chime for a solved word, a low buzz
// for a wrong check, and a little arpeggio when a case is cracked.
// Audio starts only after a user gesture (the browser's rule), and a mute
// toggle lives on the game object for the probe to flip.

export class Sound {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  /** Lazily create the AudioContext on first use (needs a user gesture). */
  ensure() {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        this.ctx = new Ctor();
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  /** One short tone: frequency in Hz, seconds long, 'sine' | 'square' | 'triangle'. */
  tone(freq, seconds, type = 'sine', when = 0, gainValue = 0.08) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(gainValue, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + seconds + 0.05);
  }

  blip() { this.tone(660, 0.07, 'sine'); }
  start() { this.tone(523, 0.09, 'triangle'); this.tone(784, 0.12, 'triangle', 0.09); }
  correct() { this.tone(523, 0.1, 'triangle'); this.tone(784, 0.16, 'triangle', 0.08); }
  wrong() { this.tone(160, 0.18, 'square', 0, 0.05); }
  hint() { this.tone(880, 0.08, 'sine'); this.tone(1174, 0.1, 'sine', 0.07); }
  miss() { this.tone(220, 0.25, 'triangle'); this.tone(147, 0.35, 'triangle', 0.12); }

  win() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, 'triangle', i * 0.11));
  }

  lose() {
    [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.22, 'triangle', i * 0.13));
  }
}
