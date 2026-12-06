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
    stopYnwaAudio();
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

const sfxCache = new Map<string, HTMLAudioElement>();

function playSfxFile(url: string, volume: number, fallback: () => void) {
  if (typeof window === "undefined" || isMuted) return;
  try {
    let audio = sfxCache.get(url);
    if (!audio) {
      audio = new Audio(url);
      audio.preload = "none";
      sfxCache.set(url, audio);
    }
    audio.volume = volume;
    audio.currentTime = 0;
    audio.play().catch(fallback);
  } catch {
    fallback();
  }
}

function synthCatMeow() {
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
}

export const playCatMeow = () => {
  playSfxFile("/sfx/cat-meow.mp3", 0.45, synthCatMeow);
};

function synthLiverpoolChime() {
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
}

export const stopYnwaAudio = () => {
  const ynwa = sfxCache.get("/sfx/ynwa-cheer.mp3");
  if (ynwa) {
    ynwa.pause();
    ynwa.currentTime = 0;
  }
};

export const playLiverpoolChime = () => {
  // Mutually exclusive with In The End track
  stopLoFiLoop();
  playSfxFile("/sfx/ynwa-cheer.mp3", 0.35, synthLiverpoolChime);
};

function synthCoffeeClink() {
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
}

export const playCoffeeClink = () => {
  playSfxFile("/sfx/coffee-clink.mp3", 0.4, synthCoffeeClink);
};

let lofiTimer: number | null = null;
let lofiStep = 0;

// Exact Eb minor (D#m) "In the End" piano hook on a 16th-note grid (~105 BPM, 142ms/step)
const PIXEL_LP_STEPS: Array<{ lead?: number; dur?: number; bass?: number } | null> = [
  { lead: 311.13, dur: 0.26, bass: 77.78 }, // 0: Eb4 + Eb2
  null,
  { lead: 466.16, dur: 0.26 },              // 2: Bb4
  null,
  { lead: 466.16, dur: 0.52 },              // 4: Bb4 (held)
  null,
  null,
  null,
  { lead: 369.99, dur: 0.34, bass: 69.3 },  // 8: Gb4 + Db2
  null,
  { lead: 349.23, dur: 0.24 },              // 10: F4
  null,
  { lead: 349.23, dur: 0.14 },              // 12: F4
  { lead: 349.23, dur: 0.14 },              // 13: F4
  { lead: 369.99, dur: 0.26 },              // 14: Gb4
  null,
  { lead: 311.13, dur: 0.26, bass: 61.74 }, // 16: Eb4 + B1
  null,
  { lead: 466.16, dur: 0.26 },              // 18: Bb4
  null,
  { lead: 466.16, dur: 0.52 },              // 20: Bb4 (held)
  null,
  null,
  null,
  { lead: 369.99, dur: 0.34, bass: 69.3 },  // 24: Gb4 + Db2
  null,
  { lead: 349.23, dur: 0.24 },              // 26: F4
  null,
  { lead: 349.23, dur: 0.24 },              // 28: F4
  null,
  { lead: 369.99, dur: 0.14 },              // 30: Gb4
  { lead: 349.23, dur: 0.16 },              // 31: F4 turnaround
];

function playPixelNote(step: { lead?: number; dur?: number; bass?: number } | null) {
  if (!step) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const dur = step.dur ?? 0.24;

    if (step.lead) {
      // Crisp 8-bit square + warm triangle layer (chiptune piano timbre)
      const sq = ctx.createOscillator();
      const sqGain = ctx.createGain();
      sq.type = "square";
      sq.frequency.setValueAtTime(step.lead, now);
      sqGain.gain.setValueAtTime(0.001, now);
      sqGain.gain.linearRampToValueAtTime(0.013, now + 0.01);
      sqGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      sq.connect(sqGain);
      sqGain.connect(ctx.destination);
      sq.start(now);
      sq.stop(now + dur + 0.02);

      const tri = ctx.createOscillator();
      const triGain = ctx.createGain();
      tri.type = "triangle";
      tri.frequency.setValueAtTime(step.lead, now);
      triGain.gain.setValueAtTime(0.001, now);
      triGain.gain.linearRampToValueAtTime(0.032, now + 0.01);
      triGain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.08);
      tri.connect(triGain);
      triGain.connect(ctx.destination);
      tri.start(now);
      tri.stop(now + dur + 0.1);
    }

    if (step.bass) {
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = "triangle";
      bassOsc.frequency.setValueAtTime(step.bass, now);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.linearRampToValueAtTime(0.045, now + 0.02);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
      bassOsc.connect(bassGain);
      bassGain.connect(ctx.destination);
      bassOsc.start(now);
      bassOsc.stop(now + 1.0);
    }
  } catch {}
}

let bgAudio: HTMLAudioElement | null = null;
let isMusicPlaying = false;
const musicListeners = new Set<(playing: boolean) => void>();

const notifyMusicListeners = () => {
  musicListeners.forEach((fn) => fn(isMusicPlaying));
};

export const getMusicPlaying = () => isMusicPlaying;

export const subscribeMusicState = (listener: (playing: boolean) => void) => {
  musicListeners.add(listener);
  return () => {
    musicListeners.delete(listener);
  };
};

const TRACK_URL = encodeURI(
  "/In The End [8 Bit Tribute to Chester Bennington (RIP) & Linkin Park] - 8 Bit Universe.mp3",
);

export const startLoFiLoop = () => {
  if (typeof window === "undefined") return;
  // Mutually exclusive with YNWA track
  stopYnwaAudio();
  isMusicPlaying = true;
  notifyMusicListeners();
  if (isMuted) return;
  try {
    if (!bgAudio) {
      bgAudio = new Audio(TRACK_URL);
      bgAudio.loop = true;
      bgAudio.volume = 0.25;
      bgAudio.preload = "none";
    }
    bgAudio.play().catch(() => {
      if (lofiTimer !== null) window.clearInterval(lofiTimer);
      lofiStep = 0;
      playPixelNote(PIXEL_LP_STEPS[0]);
      lofiTimer = window.setInterval(() => {
        if (isMuted || !isMusicPlaying) {
          if (lofiTimer !== null) {
            window.clearInterval(lofiTimer);
            lofiTimer = null;
          }
          return;
        }
        lofiStep = (lofiStep + 1) % PIXEL_LP_STEPS.length;
        playPixelNote(PIXEL_LP_STEPS[lofiStep]);
      }, 142);
    });
  } catch {}
};

export const stopLoFiLoop = () => {
  isMusicPlaying = false;
  notifyMusicListeners();
  if (typeof window === "undefined") return;
  if (bgAudio) {
    bgAudio.pause();
  }
  if (lofiTimer !== null) {
    window.clearInterval(lofiTimer);
    lofiTimer = null;
  }
};

export const toggleMusicLoop = () => {
  if (isMusicPlaying) {
    stopLoFiLoop();
    return false;
  }
  startLoFiLoop();
  return true;
};
