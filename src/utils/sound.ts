// Lightweight synthesized Web Audio API sound effects (zero external assets)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.09,
  delay = 0,
  freqEnd?: number
): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const soundFx = {
  click(muted: boolean) {
    if (muted) return;
    playTone(520, 0.06, 'sine', 0.045, 0, 420);
  },

  correct(muted: boolean, combo: number) {
    if (muted) return;
    const base = combo >= 3 ? 587.33 : 523.25; // D5 or C5
    playTone(base, 0.14, 'triangle', 0.09, 0);
    playTone(base * 1.25, 0.18, 'triangle', 0.09, 0.075);
    if (combo >= 3) {
      playTone(base * 1.5, 0.28, 'sine', 0.085, 0.15);
    }
  },

  wrong(muted: boolean) {
    if (muted) return;
    playTone(230, 0.16, 'sawtooth', 0.055, 0, 185);
    playTone(170, 0.24, 'triangle', 0.065, 0.1, 130);
  },

  tick(muted: boolean) {
    if (muted) return;
    playTone(880, 0.045, 'sine', 0.032, 0);
  },

  lifeline(muted: boolean) {
    if (muted) return;
    playTone(440, 0.12, 'sine', 0.06, 0);
    playTone(660, 0.18, 'sine', 0.06, 0.07);
  },

  finish(muted: boolean, highGrade: boolean) {
    if (muted) return;
    const notes = highGrade ? [523.25, 659.25, 783.99, 1046.5] : [392.0, 493.88, 587.33];
    notes.forEach((n, idx) => {
      playTone(n, 0.32, 'triangle', 0.075, idx * 0.09);
    });
  },
};
