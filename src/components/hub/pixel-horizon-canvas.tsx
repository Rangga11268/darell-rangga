"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/app/providers/language-provider";
import { playMicroTick } from "@/lib/sound";

type Season = "winter" | "spring";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

const W = 240;
const SKY_H = 104;
const WATERFALL_H = 112;

interface SkyState {
  phaseLabel: string;
  timeStr: string;
  isNightSky: boolean;
  starAlpha: number;
  sunX: number;
  sunY: number;
  moonX: number;
  moonY: number;
  top: string;
  mid: string;
  bot: string;
  ridgeBack: string;
  ridgeFront: string;
  cloud: string;
  showBirds: boolean;
}

function getSolarSkyState(now: Date, isDark: boolean, isId: boolean): SkyState {
  const h = now.getHours();
  const m = now.getMinutes();
  const hourFloat = h + m / 60;
  const timeStr = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

  // Parabolic sun arc: 05:30 (left) -> 12:00 (top) -> 18:30 (right)
  const dayProg = Math.min(1, Math.max(0, (hourFloat - 5.5) / 13));
  const sunX = Math.round(24 + dayProg * 192);
  const sunY = Math.round(74 - Math.sin(dayProg * Math.PI) * 56);

  // Parabolic moon arc: 18:00 (left) -> 00:00 (top) -> 06:00 (right)
  const nightHour = hourFloat >= 18 ? hourFloat - 18 : hourFloat + 6;
  const nightProg = Math.min(1, Math.max(0, nightHour / 12));
  const moonX = Math.round(28 + nightProg * 184);
  const moonY = Math.round(68 - Math.sin(nightProg * Math.PI) * 48);

  // Respect manual theme override if user toggled opposite of real clock
  const clockIsNight = hourFloat >= 18 || hourFloat < 5.5;
  if (isDark && !clockIsNight) {
    return {
      phaseLabel: isId ? "Malam (Manual)" : "Night (Manual)",
      timeStr,
      isNightSky: true,
      starAlpha: 1,
      sunX,
      sunY,
      moonX: 186,
      moonY: 22,
      top: "#090f24",
      mid: "#0e1a36",
      bot: "#070b16",
      ridgeBack: "#0f1c36",
      ridgeFront: "#091122",
      cloud: "rgba(125, 211, 252, 0.16)",
      showBirds: false,
    };
  }
  if (!isDark && clockIsNight) {
    return {
      phaseLabel: isId ? "Pagi (Manual)" : "Morning (Manual)",
      timeStr,
      isNightSky: false,
      starAlpha: 0,
      sunX: 84,
      sunY: 28,
      moonX,
      moonY,
      top: "#38bdf8",
      mid: "#bae6fd",
      bot: "#eef2f6",
      ridgeBack: "#93c5fd",
      ridgeFront: "#64748b",
      cloud: "rgba(255, 255, 255, 0.92)",
      showBirds: true,
    };
  }

  // Real-time 6 atmospheric phases
  if (hourFloat >= 5.5 && hourFloat < 7.5) {
    return {
      phaseLabel: isId ? "Subuh" : "Dawn",
      timeStr,
      isNightSky: false,
      starAlpha: 0.3,
      sunX,
      sunY,
      moonX,
      moonY,
      top: "#312e81",
      mid: "#f472b6",
      bot: "#fed7aa",
      ridgeBack: "#7c3aed",
      ridgeFront: "#334155",
      cloud: "rgba(254, 215, 170, 0.75)",
      showBirds: true,
    };
  }
  if (hourFloat >= 7.5 && hourFloat < 11) {
    return {
      phaseLabel: isId ? "Pagi" : "Morning",
      timeStr,
      isNightSky: false,
      starAlpha: 0,
      sunX,
      sunY,
      moonX,
      moonY,
      top: "#38bdf8",
      mid: "#bae6fd",
      bot: "#eef2f6",
      ridgeBack: "#93c5fd",
      ridgeFront: "#64748b",
      cloud: "rgba(255, 255, 255, 0.92)",
      showBirds: true,
    };
  }
  if (hourFloat >= 11 && hourFloat < 15) {
    return {
      phaseLabel: isId ? "Siang" : "Noon",
      timeStr,
      isNightSky: false,
      starAlpha: 0,
      sunX,
      sunY,
      moonX,
      moonY,
      top: "#0284c7",
      mid: "#7dd3fc",
      bot: "#eef2f6",
      ridgeBack: "#60a5fa",
      ridgeFront: "#475569",
      cloud: "rgba(255, 255, 255, 0.95)",
      showBirds: true,
    };
  }
  if (hourFloat >= 15 && hourFloat < 17.25) {
    return {
      phaseLabel: isId ? "Sore" : "Afternoon",
      timeStr,
      isNightSky: false,
      starAlpha: 0,
      sunX,
      sunY,
      moonX,
      moonY,
      top: "#2563eb",
      mid: "#93c5fd",
      bot: "#fde68a",
      ridgeBack: "#64748b",
      ridgeFront: "#334155",
      cloud: "rgba(254, 243, 199, 0.88)",
      showBirds: true,
    };
  }
  if (hourFloat >= 17.25 && hourFloat < 18.75) {
    return {
      phaseLabel: isId ? "Senja" : "Dusk",
      timeStr,
      isNightSky: true,
      starAlpha: 0.45,
      sunX,
      sunY,
      moonX,
      moonY,
      top: "#1e1b4b",
      mid: "#be185d",
      bot: "#ea580c",
      ridgeBack: "#4c1d95",
      ridgeFront: "#1e293b",
      cloud: "rgba(251, 146, 60, 0.42)",
      showBirds: false,
    };
  }

  return {
    phaseLabel: isId ? "Malam" : "Night",
    timeStr,
    isNightSky: true,
    starAlpha: 1,
    sunX,
    sunY,
    moonX,
    moonY,
    top: "#090f24",
    mid: "#0e1a36",
    bot: "#070b16",
    ridgeBack: "#0f1c36",
    ridgeFront: "#091122",
    cloud: "rgba(125, 211, 252, 0.16)",
    showBirds: false,
  };
}

/**
 * Lightweight procedural pixel-art waterfall horizon rendered on a pixelated
 * HTML5 canvas. Pauses automatically via IntersectionObserver when offscreen
 * (0% idle CPU) and supports Winter / Autumn + Day / Night.
 */
export function PixelHorizonCanvas({
  children,
  variant = "waterfall",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "waterfall" | "sky";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const { language } = useLanguage();
  const isId = language === "id";
  const isDark = resolvedTheme !== "light";
  const [season, setSeason] = useState<Season>("winter");
  const [chatIndex, setChatIndex] = useState(0);
  const [now, setNow] = useState<Date>(() => new Date());
  const [gameMode, setGameMode] = useState<"idle" | "playing" | "won" | "lost">("idle");
  const [clashPctDisplay, setClashPctDisplay] = useState(50);
  const [counterActive, setCounterActive] = useState(false);
  const [wins, setWins] = useState(0);
  const gameRef = useRef<{
    mode: "idle" | "playing" | "won" | "lost";
    clashPct: number;
    counterWindow: boolean;
    outcomeTick: number;
  }>({
    mode: "idle",
    clashPct: 50,
    counterWindow: false,
    outcomeTick: 0,
  });
  const H = variant === "waterfall" ? WATERFALL_H : SKY_H;

  const startGame = useCallback(() => {
    playMicroTick();
    gameRef.current = {
      mode: "playing",
      clashPct: 48,
      counterWindow: false,
      outcomeTick: 0,
    };
    setGameMode("playing");
    setClashPctDisplay(48);
    setCounterActive(false);
  }, []);

  const exitGame = useCallback(() => {
    playMicroTick();
    gameRef.current.mode = "idle";
    gameRef.current.clashPct = 50;
    gameRef.current.counterWindow = false;
    setGameMode("idle");
    setCounterActive(false);
  }, []);

  const triggerBlast = useCallback(() => {
    const g = gameRef.current;
    if (g.mode !== "playing") return;
    playMicroTick();
    const gain = g.counterWindow ? 14 : 6.5;
    g.clashPct = Math.min(100, g.clashPct + gain);
    if (g.counterWindow) {
      g.counterWindow = false;
      setCounterActive(false);
    }
    setClashPctDisplay(Math.round(g.clashPct));
    if (g.clashPct >= 100) {
      g.mode = "won";
      g.outcomeTick = 0;
      setGameMode("won");
      setWins((w) => w + 1);
    }
  }, []);

  useEffect(() => {
    if (variant !== "waterfall" || gameMode !== "playing") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        triggerBlast();
      } else if (e.key === "Escape") {
        exitGame();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [variant, gameMode, triggerBlast, exitGame]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const skyState = getSolarSkyState(now, isDark, isId);

  const dialogues = isId
    ? [
        {
          speaker: "doom" as const,
          text: "Kalian hidup dari nyawa curian. Sekarang kembalikan!",
        },
        { speaker: "him" as const, text: "Tidak semudah itu, Doom!" },
        { speaker: "doom" as const, text: "Every choice has consequences." },
        { speaker: "her" as const, text: "Lihat langitnya! Dua Bumi mau tabrakan!" },
      ]
    : [
        {
          speaker: "doom" as const,
          text: "All of you have lived stolen lives. Give them back.",
        },
        { speaker: "him" as const, text: "Not without a fight, Doom!" },
        { speaker: "doom" as const, text: "Every choice has consequences." },
        { speaker: "her" as const, text: "Look up! Two Earths are colliding!" },
      ];

  useEffect(() => {
    if (variant !== "waterfall") return;
    const id = window.setInterval(() => {
      setChatIndex((prev) => (prev + 1) % 4);
    }, 4200);
    return () => window.clearInterval(id);
  }, [variant]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Seed particles (snow/petals, spray, stars)
    const flakes: Particle[] = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 37) % W,
      y: (i * 19) % H,
      vx: ((i % 5) - 2) * 0.08,
      vy: 0.22 + (i % 4) * 0.08,
      size: i % 5 === 0 ? 2 : 1,
      phase: i * 0.7,
    }));

    const spray: Particle[] = Array.from({ length: 34 }, (_, i) => ({
      x: 96 + ((i * 11) % 48),
      y: 66 + (i % 8),
      vx: ((i % 7) - 3) * 0.14,
      vy: -(0.14 + (i % 3) * 0.08),
      size: i % 3 === 0 ? 2 : 1,
      phase: i * 1.1,
    }));

    const stars = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 53 + 11) % W,
      y: 3 + ((i * 17) % 24),
      phase: i * 0.9,
    }));

    let rafId = 0;
    let isVisible = true;
    let tick = 0;
    let lastFrame = 0;

    // Pre-cache gradients once per effect lifecycle (avoids 20+ allocations/sec)
    const skyBannerGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyBannerGrad.addColorStop(0, skyState.top);
    skyBannerGrad.addColorStop(0.55, skyState.mid);
    skyBannerGrad.addColorStop(1, skyState.bot);

    const auroraGrad = ctx.createLinearGradient(0, 14, W, 52);
    auroraGrad.addColorStop(0, "rgba(56, 189, 248, 0.08)");
    auroraGrad.addColorStop(0.5, "rgba(45, 212, 191, 0.13)");
    auroraGrad.addColorStop(1, "rgba(99, 102, 241, 0.08)");

    const wfSkyGrad = ctx.createLinearGradient(0, 0, 0, 62);
    wfSkyGrad.addColorStop(0, skyState.top);
    wfSkyGrad.addColorStop(0.55, skyState.mid);
    wfSkyGrad.addColorStop(1, skyState.bot);

    const wfGrad = ctx.createLinearGradient(0, 30, 0, 88);
    if (season === "spring") {
      wfGrad.addColorStop(0, isDark ? "#0f766e" : "#0d9488");
      wfGrad.addColorStop(0.5, isDark ? "#14b8a6" : "#2dd4bf");
      wfGrad.addColorStop(0.85, "#5eead4");
      wfGrad.addColorStop(1, "#ccfbf1");
    } else {
      wfGrad.addColorStop(0, isDark ? "#1d4ed8" : "#0284c7");
      wfGrad.addColorStop(0.45, isDark ? "#0284c7" : "#0ea5e9");
      wfGrad.addColorStop(0.85, "#38bdf8");
      wfGrad.addColorStop(1, "#e0f2fe");
    }

    const drawFrame = (t: number) => {
      if (variant === "sky") {
        ctx.fillStyle = skyBannerGrad;
        ctx.fillRect(0, 0, W, H);

        if (skyState.isNightSky) {
          ctx.fillStyle = auroraGrad;
          ctx.fillRect(0, 12, W, 42);
        }

        if (skyState.starAlpha > 0) {
          // Twinkling stars (ice-blue & warm starlight)
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            const b = (0.3 + 0.7 * Math.abs(Math.sin(t * 0.04 + s.phase))) * skyState.starAlpha;
            ctx.fillStyle =
              i % 4 === 0
                ? `rgba(253, 224, 71, ${b.toFixed(2)})`
                : `rgba(186, 230, 253, ${b.toFixed(2)})`;
            ctx.fillRect(s.x, (s.y * 2.7) % (H - 28), 1, 1);
          }
        }

        if (skyState.isNightSky) {
          // Moving Pixel Moon along real-time night arc
          const mx = skyState.moonX;
          const my = skyState.moonY;
          ctx.fillStyle = "rgba(125, 211, 252, 0.16)";
          ctx.fillRect(mx - 8, my - 8, 17, 17);
          ctx.fillStyle = "#fef9c3";
          ctx.fillRect(mx - 4, my - 4, 9, 9);
          ctx.fillRect(mx - 5, my - 2, 11, 5);
          ctx.fillRect(mx - 2, my - 5, 5, 11);
          ctx.fillStyle = "#fde68a";
          ctx.fillRect(mx + 1, my - 2, 2, 2);
          ctx.fillRect(mx - 2, my + 1, 1, 2);
        } else {
          // Moving Pixel Sun along real-time day arc (East -> Noon -> West)
          const sx = skyState.sunX;
          const sy = skyState.sunY;
          const pulse = Math.sin(t * 0.05) > 0 ? 1 : 0;
          ctx.fillStyle = "rgba(251, 191, 36, 0.28)";
          ctx.fillRect(sx - 9 - pulse, sy - 9 - pulse, 19 + pulse * 2, 19 + pulse * 2);
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(sx - 5, sy - 5, 11, 11);
          ctx.fillStyle = "#fde047";
          ctx.fillRect(sx - 4, sy - 4, 9, 9);
          ctx.fillRect(sx - 6, sy - 2, 13, 5);
          ctx.fillRect(sx - 2, sy - 6, 5, 13);
        }

        // Marvel Incursion Event: Two Round Earths colliding with concentric golden shockwave rings
        const incX = 82;
        const incY = 40;
        const incPulse = Math.sin(t * 0.08);
        const collideShift = Math.round(incPulse * 1);

        const drawPixelDisc = (cx: number, cy: number, r: number, color: string) => {
          ctx.fillStyle = color;
          for (let dy = -r; dy <= r; dy++) {
            const halfW = Math.floor(Math.sqrt(r * r - dy * dy));
            ctx.fillRect(cx - halfW, cy + dy, halfW * 2 + 1, 1);
          }
        };

        const drawPixelRing = (cx: number, cy: number, r: number, color: string) => {
          ctx.fillStyle = color;
          for (let dy = -r; dy <= r; dy++) {
            const dx = Math.round(Math.sqrt(r * r - dy * dy));
            ctx.fillRect(cx - dx, cy + dy, 1, 1);
            ctx.fillRect(cx + dx, cy + dy, 1, 1);
          }
          for (let dx = -r; dx <= r; dx++) {
            const dy = Math.round(Math.sqrt(r * r - dx * dx));
            ctx.fillRect(cx + dx, cy - dy, 1, 1);
            ctx.fillRect(cx + dx, cy + dy, 1, 1);
          }
        };

        // Golden Incursion radial aura & burst rays
        drawPixelDisc(incX + 4, incY, 27, "rgba(245, 158, 11, 0.14)");
        drawPixelDisc(incX + 4, incY, 21, "rgba(251, 191, 36, 0.22)");
        ctx.fillStyle = "rgba(254, 240, 138, 0.35)";
        ctx.fillRect(incX - 30, incY, 68, 1);
        ctx.fillRect(incX + 4, incY - 31, 1, 62);
        // Diagonal golden rays
        for (let d = 14; d <= 26; d += 2) {
          ctx.fillRect(incX + 4 - d, incY - d, 1, 1);
          ctx.fillRect(incX + 4 + d, incY - d, 1, 1);
          ctx.fillRect(incX + 4 - d, incY + d, 1, 1);
          ctx.fillRect(incX + 4 + d, incY + d, 1, 1);
        }

        // Second Earth (colliding from the right — blue oceans, green/tan continents, cracked surface)
        const e2x = incX + 13 - collideShift;
        const e2y = incY;
        drawPixelDisc(e2x, e2y, 13, "#0369a1");
        ctx.fillStyle = "#65a30d";
        ctx.fillRect(e2x - 2, e2y - 7, 6, 5);
        ctx.fillRect(e2x + 1, e2y + 1, 7, 5);
        ctx.fillStyle = "#d97706";
        ctx.fillRect(e2x - 7, e2y - 3, 5, 7);
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        ctx.fillRect(e2x + 2, e2y - 9, 5, 1);
        ctx.fillRect(e2x - 4, e2y + 7, 6, 1);
        // Golden tectonic cracks on 2nd Earth
        ctx.fillStyle = "#fde047";
        ctx.fillRect(e2x - 6, e2y - 5, 4, 1);
        ctx.fillRect(e2x - 3, e2y - 4, 1, 5);
        ctx.fillRect(e2x - 5, e2y + 3, 5, 1);

        // Main Earth (left — blue oceans, green/tan continents, white clouds)
        const e1x = incX - 5 + collideShift;
        const e1y = incY;
        drawPixelDisc(e1x, e1y, 15, "#0284c7");
        ctx.fillStyle = "#84cc16";
        ctx.fillRect(e1x - 9, e1y - 7, 7, 6);
        ctx.fillRect(e1x - 6, e1y + 2, 6, 7);
        ctx.fillStyle = "#ca8a04";
        ctx.fillRect(e1x + 1, e1y - 8, 6, 10);
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.fillRect(e1x - 11, e1y - 1, 6, 2);
        ctx.fillRect(e1x - 4, e1y - 11, 7, 2);
        ctx.fillRect(e1x - 2, e1y + 9, 6, 1);
        // Impact fractures near collision seam
        ctx.fillStyle = "#fef08a";
        ctx.fillRect(e1x + 6, e1y - 5, 4, 1);
        ctx.fillRect(e1x + 7, e1y + 2, 4, 1);

        // Bright white-gold collision rift between both Earths
        ctx.fillStyle = incPulse > 0 ? "#ffffff" : "#fef08a";
        ctx.fillRect(incX + 4, incY - 12, 2, 24);
        ctx.fillRect(incX + 3, incY - 7, 1, 5);
        ctx.fillRect(incX + 6, incY + 1, 1, 6);

        // Iconic Double Concentric White-Gold Incursion Rings
        drawPixelRing(incX + 4, incY, 20, "rgba(255, 255, 255, 0.92)");
        drawPixelRing(incX + 4, incY, 24, "rgba(254, 240, 138, 0.82)");

        // Drifting Multi-Layer Pixel Clouds
        const clouds = [
          { x: 20, y: 24, w: 28, speed: 0.08 },
          { x: 88, y: 40, w: 36, speed: 0.05 },
          { x: 146, y: 18, w: 24, speed: 0.1 },
          { x: 196, y: 34, w: 26, speed: 0.07 },
        ];
        for (const c of clouds) {
          const cx = ((c.x + t * c.speed) % (W + 44)) - 22;
          ctx.fillStyle = skyState.cloud;
          ctx.fillRect(cx | 0, c.y, c.w, 6);
          ctx.fillRect((cx + 4) | 0, c.y - 3, c.w - 8, 4);
          ctx.fillRect((cx + 8) | 0, c.y - 5, c.w - 16, 3);
        }

        // Daytime gliding pixel birds
        if (skyState.showBirds) {
          const wing = Math.floor(t / 6) % 2;
          ctx.fillStyle = isDark ? "#cbd5e1" : "#334155";
          for (let b = 0; b < 3; b++) {
            const bx = ((34 + b * 48 + t * 0.18) % (W + 20)) - 10;
            const by = 28 + b * 9 + wing;
            ctx.fillRect(bx | 0, by, 1, 1);
            ctx.fillRect((bx + 2) | 0, by, 1, 1);
            ctx.fillRect((bx + 1) | 0, by + (wing ? -1 : 1), 1, 1);
          }
        }

        // Subtle drifting sparkles / snow
        ctx.fillStyle = skyState.isNightSky
          ? "rgba(186, 230, 253, 0.6)"
          : "rgba(255, 255, 255, 0.65)";
        for (let i = 0; i < 16; i++) {
          const f = flakes[i];
          const fx = (f.x + t * f.vx + W) % W;
          const fy = (f.y + t * (f.vy * 0.6)) % (H - 12);
          ctx.fillRect(fx | 0, fy | 0, 1, 1);
        }

        // Extended Layered Mountain Ridge + Pine Silhouettes at Bottom
        ctx.fillStyle = skyState.ridgeBack;
        ctx.fillRect(0, H - 16, W, 16);
        ctx.fillRect(10, H - 24, 48, 8);
        ctx.fillRect(82, H - 22, 62, 6);
        ctx.fillRect(166, H - 26, 56, 10);

        ctx.fillStyle = skyState.ridgeFront;
        ctx.fillRect(0, H - 9, W, 9);
        ctx.fillRect(28, H - 14, 34, 5);
        ctx.fillRect(114, H - 13, 44, 4);
        ctx.fillRect(184, H - 15, 38, 6);

        const skyPines = [14, 24, 46, 72, 128, 152, 192, 214, 228];
        for (const px of skyPines) {
          const py = H - 9;
          ctx.fillRect(px, py - 7, 2, 7);
          ctx.fillRect(px - 2, py - 5, 6, 2);
          ctx.fillRect(px - 3, py - 3, 8, 3);
        }
        return;
      }

      // 1. Sky backdrop (cached gradient)
      ctx.fillStyle = wfSkyGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Twinkling pixel stars (night/dusk) / faint sunbeams (day)
      if (skyState.starAlpha > 0) {
        for (const s of stars) {
          const b = (0.25 + 0.7 * Math.abs(Math.sin(t * 0.04 + s.phase))) * skyState.starAlpha;
          ctx.fillStyle = `rgba(224, 242, 254, ${b.toFixed(2)})`;
          ctx.fillRect(s.x, s.y, 1, 1);
        }
      }

      // 3. Glowing Pixel Moon / Sun synced with real-time arc
      const mx = skyState.isNightSky ? skyState.moonX : skyState.sunX;
      const my = Math.min(24, Math.max(10, Math.round((skyState.isNightSky ? skyState.moonY : skyState.sunY) * 0.45)));
      ctx.fillStyle = skyState.isNightSky ? "rgba(186, 230, 253, 0.14)" : "rgba(251, 191, 36, 0.28)";
      ctx.fillRect(mx - 7, my - 7, 15, 15);
      ctx.fillStyle = skyState.isNightSky ? "#f8fafc" : "#fde047";
      ctx.fillRect(mx - 4, my - 4, 9, 9);
      ctx.fillRect(mx - 5, my - 2, 11, 5);
      ctx.fillRect(mx - 2, my - 5, 5, 11);

      // 3b. Distant layered mountain ridge
      ctx.fillStyle = skyState.ridgeBack;
      ctx.fillRect(0, 30, W, 18);
      ctx.fillRect(16, 24, 34, 6);
      ctx.fillRect(62, 22, 42, 8);
      ctx.fillRect(138, 21, 46, 9);
      ctx.fillRect(194, 25, 36, 5);

      // 4. Distant pine silhouettes along cliff tops
      ctx.fillStyle = isDark ? "#09111e" : "#1e3a5f";
      const pineXs = [6, 15, 24, 34, 52, 74, 162, 176, 194, 212, 226];
      for (const px of pineXs) {
        const py = px < 100 ? 32 : 30;
        ctx.fillRect(px, py - 8, 2, 9);
        ctx.fillRect(px - 2, py - 6, 6, 2);
        ctx.fillRect(px - 3, py - 3, 8, 3);
      }

      // 5. Left & Right Rocky Cliffs (Deep Slate-Indigo Palette)
      ctx.fillStyle = isDark ? "#131b2b" : "#334155";
      ctx.fillRect(0, 32, 94, 56);
      ctx.fillRect(146, 30, 94, 58);

      // Cliff rock ledges & highlights
      ctx.fillStyle = isDark ? "#1e293b" : "#475569";
      ctx.fillRect(8, 40, 76, 5);
      ctx.fillRect(14, 56, 66, 4);
      ctx.fillRect(154, 38, 78, 5);
      ctx.fillRect(162, 56, 68, 4);

      // Snow (Winter) or Emerald Moss (Autumn/Spring) cap on cliff edges
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#059669"
            : "#10b981"
          : isDark
            ? "#cbd5e1"
            : "#f8fafc";
      ctx.fillRect(0, 31, 94, 2);
      ctx.fillRect(146, 29, 94, 2);

      // 6. Colored Cascading Pixel Waterfall (Center x: 94..146, y: 30..88)
      ctx.fillStyle = wfGrad;
      ctx.fillRect(94, 30, 52, 58);

      // Secondary narrow side cascade on right cliff
      ctx.fillStyle = season === "spring" ? "#2dd4bf" : "#38bdf8";
      ctx.fillRect(150, 31, 5, 55);

      // Animated falling water streaks & foam
      for (let i = 0; i < 22; i++) {
        const sx = 96 + ((i * 7) % 48);
        const sy = 30 + ((Math.floor(t * 1.4) + i * 9) % 54);
        const sh = 6 + (i % 5);
        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(255,255,255,0.85)"
            : season === "spring"
              ? "rgba(153,246,228,0.55)"
              : "rgba(186,230,253,0.6)";
        ctx.fillRect(sx, sy, 1, Math.min(sh, 88 - sy));
      }

      // 7. Colored River Pool & Ground Bank (extends flush to bottom H=112)
      ctx.fillStyle = isDark ? "#090d16" : "#1e293b";
      ctx.fillRect(0, 86, W, H - 86);

      // Shimmering colored river stream
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#134e4a"
            : "#0f766e"
          : isDark
            ? "#0c4a6e"
            : "#0369a1";
      ctx.fillRect(58, 88, 124, H - 88);
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#0d9488"
            : "#14b8a6"
          : isDark
            ? "#0284c7"
            : "#0ea5e9";
      ctx.fillRect(74, 90, 92, H - 92);

      for (let i = 0; i < 16; i++) {
        const rx = 74 + ((i * 11 + Math.floor(t * 0.45)) % 88);
        const ry = 90 + (i % 6) * 3;
        ctx.fillStyle =
          season === "spring"
            ? "rgba(204, 251, 241, 0.65)"
            : "rgba(224, 242, 254, 0.7)";
        ctx.fillRect(rx, ry, 6, 1);
      }

      // 8. Left Bank Big Pixel Tree + Hanging Swing + Two Characters (positioned inside mobile-safe center x: 24..92)
      // Tree trunk & wide overhanging branch for the swing
      ctx.fillStyle = isDark ? "#27272a" : "#18181b";
      ctx.fillRect(36, 52, 4, 35);
      ctx.fillRect(33, 58, 3, 2);
      ctx.fillRect(40, 54, 24, 3); // Overhanging branch to x=64
      ctx.fillRect(40, 57, 4, 2);

      // Lush Canopy (Silver-Blue Frost in Winter, Amber/Gold in Autumn)
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#b45309"
            : "#d97706"
          : isDark
            ? "#64748b"
            : "#94a3b8";
      ctx.fillRect(24, 36, 28, 18);
      ctx.fillRect(28, 32, 20, 22);
      ctx.fillRect(44, 42, 16, 11);
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#f59e0b"
            : "#fbbf24"
          : isDark
            ? "#e2e8f0"
            : "#f8fafc";
      ctx.fillRect(27, 35, 18, 9);
      ctx.fillRect(32, 32, 10, 5);
      ctx.fillRect(46, 44, 10, 5);

      const g = gameRef.current;
      const isPlaying = variant === "waterfall" && g.mode === "playing";
      const isWon = variant === "waterfall" && g.mode === "won";
      const isLost = variant === "waterfall" && g.mode === "lost";

      const cycle = t % 140;
      const isBattleAlert = isPlaying || isWon || isLost || (cycle >= 22 && cycle < 128);

      // Swing oscillation (gentle empty sway when she hops off during Doom's arrival)
      const swingDx = isBattleAlert
        ? Math.round(Math.sin(t * 0.04) * 1)
        : Math.round(Math.sin(t * 0.065) * 3);
      const seatX = 54 + swingDx;
      const seatY = 77 - Math.abs(swingDx) * 0.4;

      // Swing ropes (two pixel lines from branch x=54 & x=60 down to seat)
      ctx.fillStyle = isDark ? "#cbd5e1" : "#94a3b8";
      for (let ry = 57; ry < seatY; ry++) {
        const progress = (ry - 57) / (seatY - 57);
        const rxOffset = Math.round(swingDx * progress);
        ctx.fillRect(54 + rxOffset, ry, 1, 1);
        ctx.fillRect(60 + rxOffset, ry, 1, 1);
      }
      // Wooden swing seat
      ctx.fillStyle = "#92400e";
      ctx.fillRect(seatX - 1, seatY | 0, 9, 2);

      // Character 1: Woman — swinging peacefully before Doom arrives, then hops off behind you cheering/guarding!
      if (!isBattleAlert) {
        const herX = seatX + 1;
        const herY = (seatY | 0) - 9;
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(herX + 3, herY + 9, 3, 2);
        ctx.fillRect(herX + 5, herY + 10, 2, 2);
        ctx.fillStyle = season === "spring" ? "#f59e0b" : "#f43f5e";
        ctx.fillRect(herX + 1, herY + 4, 4, 5);
        ctx.fillStyle = "#fed7aa";
        ctx.fillRect(herX + 1, herY + 1, 3, 3);
        ctx.fillStyle = "#451a03";
        ctx.fillRect(herX, herY, 4, 2);
        ctx.fillRect(herX, herY + 1, 1, 6);
      } else {
        const hop = Math.sin(t * 0.28) > 0.3 ? -1 : 0;
        const herX = 63;
        const herY = 73 + hop;
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(herX + 1, herY + 9, 1, 5 - hop);
        ctx.fillRect(herX + 3, herY + 9, 1, 5 - hop);
        ctx.fillStyle = season === "spring" ? "#f59e0b" : "#f43f5e";
        ctx.fillRect(herX + 1, herY + 4, 4, 5);
        ctx.fillRect(herX, herY + 3 + hop, 1, 2);
        ctx.fillRect(herX + 5, herY + 3 + hop, 1, 2);
        if (isPlaying || isWon || (cycle >= 54 && cycle < 120)) {
          ctx.fillStyle = "rgba(251, 113, 133, 0.75)";
          ctx.fillRect(herX + 6, herY + 2, 1, 2);
        }
        ctx.fillStyle = "#fed7aa";
        ctx.fillRect(herX + 1, herY + 1, 3, 3);
        ctx.fillStyle = "#451a03";
        ctx.fillRect(herX, herY, 4, 2);
        ctx.fillRect(herX, herY + 1, 1, 6);
      }

      // Character 2: Male (You) + Doctor Doom Portal Entrance & Energy Clash
      let portalScale = 0;
      let showDoom = false;
      let doomX = 158;
      let isClashing = false;

      if (isPlaying) {
        showDoom = true;
        doomX = 158;
        isClashing = true;
      } else if (isWon) {
        // Doom knocked back into an opening portal and banished!
        const wt = g.outcomeTick;
        portalScale = wt < 24 ? 1 : Math.max(0, 1 - (wt - 24) / 14);
        showDoom = wt < 22;
        doomX = Math.min(168, 158 + Math.round(wt * 0.5));
      } else if (isLost) {
        showDoom = true;
        doomX = 154;
      } else {
        if (cycle < 22) {
          portalScale = cycle / 22;
        } else if (cycle < 46) {
          portalScale = 1;
        } else if (cycle < 58) {
          portalScale = 1 - (cycle - 46) / 12;
        } else if (cycle >= 122 && cycle < 132) {
          portalScale = (cycle - 122) / 10;
        } else if (cycle >= 132) {
          portalScale = 1 - (cycle - 132) / 8;
        }

        showDoom = cycle >= 20 && cycle <= 135;
        if (cycle >= 20 && cycle < 42) {
          const stepProg = (cycle - 20) / 22;
          doomX = Math.round(166 - stepProg * 8);
        } else if (cycle >= 124) {
          const backProg = Math.min(1, (cycle - 124) / 10);
          doomX = Math.round(158 + backProg * 8);
        }
        isClashing = cycle >= 54 && cycle < 120;
      }

      // Character 2: Male (You)
      const himX = isWon ? 77 : isLost ? 71 : 74;
      const breathY = Math.sin(t * 0.14) > 0.4 ? 1 : 0;
      const himY = 72 + breathY;
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(himX, himY + 10, 2, 5 - breathY);
      ctx.fillRect(himX + 4, himY + 10, 2, 5 - breathY);
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(himX, himY + 4, 6, 6);
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(himX + 6, himY + (isClashing ? 5 : 6), 3, 2);
      if (isClashing) {
        ctx.fillStyle = g.counterWindow ? "#fde047" : "#38bdf8";
        ctx.fillRect(himX + 9, himY + 5, 2, 2);
      }
      ctx.fillStyle = "#fed7aa";
      ctx.fillRect(himX + 1, himY + 1, 4, 3);
      ctx.fillStyle = "#09090b";
      ctx.fillRect(himX + 1, himY, 5, 2);

      // Arcane Swirling Green-Gold Portal on Right Bank (behind Doom at x=166, y=77)
      if (portalScale > 0.05) {
        const px = 166;
        const py = 77;
        const pw = Math.max(2, Math.round(11 * portalScale));
        const ph = Math.max(4, Math.round(20 * portalScale));
        const swirl = Math.floor(t / 2) % 4;

        ctx.fillStyle = "rgba(34, 197, 94, 0.35)";
        ctx.fillRect(px - ((pw / 2) | 0) - 2, py - ((ph / 2) | 0) - 1, pw + 4, ph + 2);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(px - ((pw / 2) | 0), py - ((ph / 2) | 0), pw, ph);
        if (pw > 4 && ph > 6) {
          ctx.fillStyle = "#052e16";
          ctx.fillRect(px - ((pw / 2) | 0) + 2, py - ((ph / 2) | 0) + 2, pw - 4, ph - 4);
        }
        ctx.fillStyle = "#fde047";
        ctx.fillRect(px - ((pw / 2) | 0) + swirl, py - ((ph / 2) | 0), 2, 1);
        ctx.fillRect(px + ((pw / 2) | 0) - swirl, py + ((ph / 2) | 0) - 1, 2, 1);
        ctx.fillStyle = "#86efac";
        ctx.fillRect(px - ((pw / 2) | 0), py - 2 + (swirl % 4), 1, 2);
      }

      // Character 3: Doctor Doom emerging from the portal & casting green arcane energy!
      if (showDoom) {
        const doomBob = Math.sin(t * 0.14 + 1.2) > 0.4 ? 1 : 0;
        const doomY = 71 + doomBob;
        ctx.fillStyle = "#14532d";
        ctx.fillRect(doomX + 5, doomY + 3, 4, 12 - doomBob);
        ctx.fillRect(doomX + 7, doomY + 6, 3, 9 - doomBob);
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(doomX + 1, doomY + 10, 2, 6 - doomBob);
        ctx.fillRect(doomX + 4, doomY + 10, 2, 6 - doomBob);
        ctx.fillStyle = "#334155";
        ctx.fillRect(doomX + 1, doomY + 4, 5, 6);
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(doomX + 1, doomY + 4, 1, 1);
        ctx.fillRect(doomX + 5, doomY + 4, 1, 1);
        ctx.fillStyle = "#166534";
        ctx.fillRect(doomX, doomY, 7, 4);
        ctx.fillRect(doomX + 5, doomY + 1, 2, 3);
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(doomX + 1, doomY + 1, 4, 3);
        ctx.fillStyle = "#09090b";
        ctx.fillRect(doomX + 1, doomY + 2, 1, 1);
        ctx.fillRect(doomX + 3, doomY + 2, 1, 1);
        ctx.fillStyle = "#475569";
        ctx.fillRect(doomX - 3, doomY + 5, 4, 2);
        if (isClashing) {
          ctx.fillStyle = "#22c55e";
          ctx.fillRect(doomX - 5, doomY + 5, 2, 2);
        }
      }

      // Mid-air Energy Beam Clash across the Waterfall
      if (isClashing) {
        const clashX = isPlaying
          ? Math.round(87 + (g.clashPct / 100) * 64)
          : 119 + Math.round(Math.sin(t * 0.25) * 3);
        const beamY = 77;
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.fillRect(85, beamY - 1, Math.max(1, clashX - 85), 3);
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(85, beamY, Math.max(1, clashX - 85), 1);
        ctx.fillStyle = "rgba(34, 197, 94, 0.45)";
        ctx.fillRect(clashX, beamY - 1, Math.max(1, 153 - clashX), 3);
        ctx.fillStyle = "#bbf7d0";
        ctx.fillRect(clashX, beamY, Math.max(1, 153 - clashX), 1);
        const sparkSize = Math.sin(t * 0.4) > 0 || (isPlaying && g.counterWindow) ? 5 : 3;
        ctx.fillStyle = isPlaying && g.counterWindow ? "#f59e0b" : "#fef08a";
        ctx.fillRect(clashX - 2, beamY - 2, sparkSize, sparkSize);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(clashX - 1, beamY - 1, 3, 3);
      }

      // Warm glowing pixel lantern near the tree base
      const lanternPulse = Math.sin(t * 0.12) > 0 ? 0.32 : 0.22;
      ctx.fillStyle = `rgba(251, 191, 36, ${lanternPulse})`;
      ctx.fillRect(43, 79, 5, 5);
      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(45, 81, 1, 2);

      // Right Cliff Cozy Pixel Cabin with warm lit window (mobile-safe x: 168..188)
      ctx.fillStyle = isDark ? "#1e293b" : "#334155";
      ctx.fillRect(170, 72, 16, 14);
      ctx.fillStyle = isDark ? "#334155" : "#475569";
      ctx.fillRect(168, 70, 20, 3);
      ctx.fillRect(171, 68, 14, 2);
      ctx.fillStyle = "#fde047";
      ctx.fillRect(174, 76, 3, 3);
      ctx.fillRect(180, 76, 3, 3);

      // 9. Colored Mist / Spray particles at waterfall base
      for (const sp of spray) {
        const px = (sp.x + Math.sin(t * 0.08 + sp.phase) * 5) | 0;
        const py = (87 - ((t * 0.25 + sp.phase * 3) % 10)) | 0;
        ctx.fillStyle =
          season === "spring"
            ? "rgba(204, 251, 241, 0.72)"
            : "rgba(224, 242, 254, 0.75)";
        ctx.fillRect(px, py, sp.size, 1);
      }

      // 10. Drifting Snowflakes (Winter) / Warm Amber Fireflies (Autumn)
      ctx.fillStyle =
        season === "spring"
          ? "rgba(251, 191, 36, 0.85)"
          : "rgba(224, 242, 254, 0.85)";
      for (const f of flakes) {
        const fx = (f.x + t * f.vx + Math.sin(t * 0.05 + f.phase) * 2.5 + W) % W;
        const fy = (f.y + t * f.vy) % H;
        ctx.fillRect(fx | 0, fy | 0, f.size, f.size);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (!isVisible) return;
      if (now - lastFrame < 50) return; // ~20 FPS crisp retro cadence (mobile-friendly)
      lastFrame = now;
      tick += 1;

      if (variant === "waterfall") {
        const g = gameRef.current;
        if (g.mode === "playing") {
          // Doom pushes back steadily; speeds up slightly when cornered
          const push = g.clashPct > 75 ? 0.72 : 0.56;
          g.clashPct = Math.max(0, g.clashPct - push);

          // Counter window every 48 ticks for 22 ticks
          const mod = tick % 48;
          const shouldCounter = mod >= 26 && mod < 46;
          if (shouldCounter !== g.counterWindow) {
            g.counterWindow = shouldCounter;
            setCounterActive(shouldCounter);
          }

          if (tick % 3 === 0) {
            setClashPctDisplay(Math.round(g.clashPct));
          }

          if (g.clashPct <= 0) {
            g.mode = "lost";
            g.counterWindow = false;
            g.outcomeTick = 0;
            setCounterActive(false);
            setClashPctDisplay(0);
            setGameMode("lost");
          }
        } else if (g.mode === "won" || g.mode === "lost") {
          g.outcomeTick += 1;
        }
      }

      drawFrame(tick);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [
    isDark,
    season,
    variant,
    H,
    skyState.top,
    skyState.mid,
    skyState.bot,
    skyState.isNightSky,
    skyState.starAlpha,
    skyState.sunX,
    skyState.sunY,
    skyState.moonX,
    skyState.moonY,
    skyState.cloud,
    skyState.ridgeBack,
    skyState.ridgeFront,
    skyState.showBirds,
  ]);

  if (variant === "sky") {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden bg-transparent ${className}`}
      >
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          aria-hidden="true"
          style={{ imageRendering: "pixelated" }}
          className="w-full h-44 sm:h-52 lg:h-60 object-cover block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background to-transparent"
        />
        <span className="pointer-events-none absolute top-3 right-3 sm:right-5 z-20 px-2.5 py-0.5 rounded-full bg-card/85 border border-amber-500/40 text-[10px] font-mono font-bold text-foreground tracking-wider uppercase">
          {skyState.timeStr} · {skyState.phaseLabel} · <span className="text-amber-400">INCURSION</span>
        </span>
        {children && (
          <div className="relative z-10 -mt-44 sm:-mt-52 lg:-mt-60 h-44 sm:h-52 lg:h-60 px-4 sm:px-6 flex items-center justify-between">
            {children}
          </div>
        )}
      </div>
    );
  }

  const currentChat = dialogues[chatIndex];

  return (
    <div
      ref={containerRef}
      onClick={() => {
        if (gameMode === "playing") {
          triggerBlast();
        } else if (gameMode === "idle") {
          setChatIndex((prev) => (prev + 1) % dialogues.length);
        }
      }}
      className="relative w-full overflow-hidden bg-transparent cursor-pointer select-none touch-manipulation group"
      title={
        gameMode === "playing"
          ? isId
            ? "Tap cepat atau tekan Spasi!"
            : "Tap rapidly or press Space!"
          : isId
            ? "Klik untuk ganti obrolan"
            : "Click to cycle chat"
      }
    >
      {/* Procedural Pixel-Art Waterfall Canvas full-bleed */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        aria-hidden="true"
        style={{ imageRendering: "pixelated" }}
        className="w-full h-60 sm:h-72 lg:h-80 object-cover object-[42%_center] sm:object-center block opacity-95"
      />
      {/* Lightweight CSS top feather overlay (avoids per-frame canvas mask compositing on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-background to-transparent"
      />

      {/* Idle: Floating Speech Bubble + "Fight Doom" Trigger Button */}
      {gameMode === "idle" && (
        <>
          <div
            key={chatIndex}
            className={`pointer-events-none absolute bottom-[42%] z-20 transition-all duration-300 ${
              currentChat.speaker === "her"
                ? "left-[14%] sm:left-[20%]"
                : currentChat.speaker === "doom"
                  ? "right-[14%] sm:right-[24%]"
                  : "left-[24%] sm:left-[28%]"
            }`}
          >
            <div
              className={`relative max-w-[210px] sm:max-w-[270px] px-2.5 py-1 rounded-lg border shadow-md text-[10px] sm:text-[11px] font-mono font-medium leading-snug animate-in fade-in slide-in-from-bottom-1 duration-200 ${
                currentChat.speaker === "doom"
                  ? "bg-emerald-950/95 border-emerald-500/50 text-emerald-100"
                  : "bg-card/95 border-border text-foreground"
              }`}
            >
              {currentChat.text}
              <span
                aria-hidden="true"
                className={`absolute -bottom-1.5 w-2.5 h-2.5 rotate-45 border-r border-b ${
                  currentChat.speaker === "doom"
                    ? "right-4 bg-emerald-950 border-emerald-500/50"
                    : "left-4 bg-card border-border"
                }`}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              startGame();
            }}
            className="absolute top-3 left-3 sm:left-5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-[0_3px_0_0_#1e3a8a] hover:-translate-y-0.5 active:translate-y-[1px] transition-all cursor-pointer"
          >
            <span>{isId ? "⚔ Lawan Doom" : "⚔ Fight Doom"}</span>
            {wins > 0 && <span className="text-sky-200">({wins})</span>}
          </button>
        </>
      )}

      {/* Playing: Compact Beam Clash Tug-of-War HUD */}
      {gameMode === "playing" && (
        <div className="pointer-events-none absolute top-3 inset-x-3 sm:inset-x-5 z-20 flex items-center justify-between gap-2">
          <div className="flex-1 max-w-sm mx-auto rounded-full bg-card/90 border border-border/80 px-3 py-1.5 shadow-lg space-y-1">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold">
              <span className="text-sky-400">YOU {clashPctDisplay}%</span>
              <span className={counterActive ? "text-amber-400 animate-pulse" : "text-muted-foreground"}>
                {counterActive
                  ? isId
                    ? "⚡ COUNTER 2X!"
                    : "⚡ 2X COUNTER!"
                  : isId
                    ? "TAP / SPASI!"
                    : "TAP / SPACE!"}
              </span>
              <span className="text-emerald-400">DOOM {100 - clashPctDisplay}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-emerald-500/70 overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-[width] duration-75"
                style={{ width: `${clashPctDisplay}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              exitGame();
            }}
            className="pointer-events-auto px-2.5 py-1 rounded-full bg-card/90 border border-border text-[10px] font-mono font-bold text-muted-foreground hover:text-foreground cursor-pointer"
          >
            {isId ? "Keluar" : "Exit"}
          </button>
        </div>
      )}

      {/* Win / Lose Overlay */}
      {(gameMode === "won" || gameMode === "lost") && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-card/95 border border-border shadow-xl font-mono"
        >
          <span
            className={`text-[11px] font-bold ${
              gameMode === "won" ? "text-sky-400" : "text-emerald-400"
            }`}
          >
            {gameMode === "won"
              ? isId
                ? "DOOM TERUSIR!"
                : "DOOM BANISHED!"
              : isId
                ? "DOOM MENANG!"
                : "DOOM PREVAILS!"}
          </span>
          <button
            type="button"
            onClick={startGame}
            className="px-2.5 py-1 rounded-full bg-foreground text-background text-[10px] font-bold cursor-pointer hover:opacity-90"
          >
            {isId ? "Main Lagi" : "Retry"}
          </button>
          <button
            type="button"
            onClick={exitGame}
            className="px-2 py-1 rounded-full border border-border text-[10px] text-muted-foreground hover:text-foreground cursor-pointer"
          >
            {isId ? "Tutup" : "Close"}
          </button>
        </div>
      )}

      {/* Top-Right Interactive Season Pill (Winter ↔ Autumn) */}
      {gameMode === "idle" && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSeason((prev) => (prev === "winter" ? "spring" : "winter"));
          }}
          className="absolute top-3 right-3 sm:right-5 z-20 px-2.5 py-0.5 rounded-full bg-card/85 hover:bg-card border border-border/80 text-[10px] font-mono font-bold text-foreground tracking-wider uppercase transition-colors cursor-pointer"
          title="Switch pixel-art season"
        >
          {season === "winter" ? "❄ WINTER" : "✦ AUTUMN"} • 20 FPS
        </button>
      )}

      {/* Optional Foreground Content Slot */}
      {children && (
        <div className="relative z-10 px-5 sm:px-8 lg:px-10 py-3.5 -mt-16">
          {children}
        </div>
      )}
    </div>
  );
}
