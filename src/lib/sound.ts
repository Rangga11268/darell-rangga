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

// 8-bit / Pixel Chiptune rendition of Linkin Park's iconic "In the End" motif (E minor)
const PIXEL_LP_MELODY: Array<{ lead: number; bass?: number }> = [
  { lead: 329.63, bass: 82.41 }, // E4 + E2
  { lead: 493.88 },              // B4
  { lead: 493.88 },              // B4
  { lead: 392.0 },               // G4
  { lead: 369.99, bass: 73.42 }, // F#4 + D2
  { lead: 369.99 },              // F#4
  { lead: 369.99 },              // F#4
  { lead: 392.0 },               // G4
  { lead: 329.63, bass: 65.41 }, // E4 + C2
  { lead: 493.88 },              // B4
  { lead: 493.88 },              // B4
  { lead: 392.0 },               // G4
  { lead: 369.99, bass: 73.42 }, // F#4 + D2
  { lead: 369.99 },              // F#4
  { lead: 392.0 },               // G4
  { lead: 369.99 },              // F#4
];

function playPixelNote(step: { lead: number; bass?: number }) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;

    // 8-bit square wave lead
    const leadOsc = ctx.createOscillator();
    const leadGain = ctx.createGain();
    leadOsc.type = "square";
    leadOsc.frequency.setValueAtTime(step.lead, now);
    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.linearRampToValueAtTime(0.018, now + 0.015);
    leadGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    leadOsc.connect(leadGain);
    leadGain.connect(ctx.destination);
    leadOsc.start(now);
    leadOsc.stop(now + 0.25);

    // Warm triangle bass on downbeats
    if (step.bass) {
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = "triangle";
      bassOsc.frequency.setValueAtTime(step.bass, now);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.linearRampToValueAtTime(0.04, now + 0.02);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      bassOsc.connect(bassGain);
      bassGain.connect(ctx.destination);
      bassOsc.start(now);
      bassOsc.stop(now + 0.58);
    }
  } catch {}
}

export const startLoFiLoop = () => {
  if (typeof window === "undefined" || isMuted) return;
  stopLoFiLoop();
  lofiStep = 0;
  playPixelNote(PIXEL_LP_MELODY[0]);
  lofiTimer = window.setInterval(() => {
    if (isMuted) {
      stopLoFiLoop();
      return;
    }
    lofiStep = (lofiStep + 1) % PIXEL_LP_MELODY.length;
    playPixelNote(PIXEL_LP_MELODY[lofiStep]);
  }, 270);
};

export const stopLoFiLoop = () => {
  if (typeof window !== "undefined" && lofiTimer !== null) {
    window.clearInterval(lofiTimer);
    lofiTimer = null;
  }
};
