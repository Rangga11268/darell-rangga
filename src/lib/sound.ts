// Synthesized Web Audio Utility (0 KB external download)
// Uses native browser AudioContext to produce a subtle, tactile 3ms mechanical "tick"

let audioCtx: AudioContext | null = null;
let isMuted = false;

if (typeof window !== "undefined") {
  try {
    isMuted = localStorage.getItem("sound-muted") === "true";
  } catch {
    isMuted = false;
  }
}

export const getSoundMuted = () => isMuted;

export const setSoundMuted = (muted: boolean) => {
  isMuted = muted;
  if (muted) {
    stopLoFiLoop();
  }
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("sound-muted", String(muted));
    } catch {}
  }
};

export const toggleSound = () => {
  setSoundMuted(!isMuted);
  return !isMuted;
};

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || isMuted) return null;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export const playMicroTick = () => {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(850, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(380, ctx.currentTime + 0.025);

    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.03);
  } catch {
    // Gracefully handle any browser audio policy restrictions
  }
};

export const playCatMeow = () => {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(410, now + 0.28);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  } catch {}
};

export const playLiverpoolChime = () => {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.04, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  } catch {}
};

export const playCoffeeClink = () => {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.exponentialRampToValueAtTime(1220, now + 0.08);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  } catch {}
};

let lofiTimer: number | null = null;
let lofiStep = 0;

const LOFI_CHORDS = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0],  // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 349.23], // G7
];

function playLoFiChord(freqs: number[]) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.025);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.025);
      gain.gain.linearRampToValueAtTime(0.016, now + idx * 0.025 + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.025);
      osc.stop(now + 1.4);
    });
  } catch {}
}

export const startLoFiLoop = () => {
  if (typeof window === "undefined" || isMuted) return;
  stopLoFiLoop();
  lofiStep = 0;
  playLoFiChord(LOFI_CHORDS[lofiStep % LOFI_CHORDS.length]);
  lofiTimer = window.setInterval(() => {
    if (isMuted) {
      stopLoFiLoop();
      return;
    }
    lofiStep = (lofiStep + 1) % LOFI_CHORDS.length;
    playLoFiChord(LOFI_CHORDS[lofiStep]);
  }, 1450);
};

export const stopLoFiLoop = () => {
  if (typeof window !== "undefined" && lofiTimer !== null) {
    window.clearInterval(lofiTimer);
    lofiTimer = null;
  }
};
