"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/app/providers/language-provider";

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
const SKY_H = 68;
const WATERFALL_H = 112;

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
  const H = variant === "waterfall" ? WATERFALL_H : SKY_H;

  const dialogues = isId
    ? [
        { speaker: "him" as const, text: "Ngodingnya udah beres nih." },
        { speaker: "her" as const, text: "Akhirnya! Sini main ayunan dulu." },
        { speaker: "him" as const, text: "Air terjunnya tenang banget ya." },
        { speaker: "her" as const, text: "Iya, betah duduk di sini lama-lama." },
      ]
    : [
        { speaker: "him" as const, text: "All shipped for today." },
        { speaker: "her" as const, text: "Finally! Come swing for a bit." },
        { speaker: "him" as const, text: "The waterfall looks so calm." },
        { speaker: "her" as const, text: "Yeah, could stay here all evening." },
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

    const drawFrame = (t: number) => {
      if (variant === "sky") {
        // Sky gradient with atmospheric color, feathered into page background at bottom
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
        if (isDark) {
          skyGrad.addColorStop(0, "#090f24");
          skyGrad.addColorStop(0.55, "#0e1a36");
          skyGrad.addColorStop(1, "#070b16");
        } else {
          skyGrad.addColorStop(0, "#7dd3fc");
          skyGrad.addColorStop(0.55, "#bae6fd");
          skyGrad.addColorStop(1, "#eef2f6");
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        // Subtle pixel aurora band in Dark Mode / warm horizon glow in Light Mode
        if (isDark) {
          const aurora = ctx.createLinearGradient(0, 12, W, 38);
          aurora.addColorStop(0, "rgba(56, 189, 248, 0.08)");
          aurora.addColorStop(0.5, "rgba(45, 212, 191, 0.12)");
          aurora.addColorStop(1, "rgba(99, 102, 241, 0.08)");
          ctx.fillStyle = aurora;
          ctx.fillRect(0, 10, W, 30);
        }

        if (isDark) {
          // Twinkling stars (ice-blue & warm starlight)
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            const b = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.04 + s.phase));
            ctx.fillStyle =
              i % 4 === 0
                ? `rgba(253, 224, 71, ${b.toFixed(2)})`
                : `rgba(186, 230, 253, ${b.toFixed(2)})`;
            ctx.fillRect(s.x, (s.y * 2.1) % (H - 8), 1, 1);
          }

          // Pixel Moon + Soft Sky-Blue Halo
          const mx = 192;
          const my = 20;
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
          // Warm Pixel Sun + Rays
          const sx = 192;
          const sy = 20;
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

        // Drifting Pixel Clouds
        const clouds = [
          { x: 26, y: 18, w: 26, speed: 0.09 },
          { x: 96, y: 28, w: 34, speed: 0.06 },
          { x: 148, y: 12, w: 22, speed: 0.11 },
        ];
        for (const c of clouds) {
          const cx = ((c.x + t * c.speed) % (W + 40)) - 20;
          ctx.fillStyle = isDark
            ? "rgba(125, 211, 252, 0.18)"
            : "rgba(255, 255, 255, 0.92)";
          ctx.fillRect(cx | 0, c.y, c.w, 6);
          ctx.fillRect((cx + 4) | 0, c.y - 3, c.w - 8, 4);
          ctx.fillRect((cx + 8) | 0, c.y - 5, c.w - 16, 3);
        }

        // Subtle drifting sparkles / snow
        ctx.fillStyle = isDark
          ? "rgba(186, 230, 253, 0.65)"
          : "rgba(255, 255, 255, 0.75)";
        for (let i = 0; i < 18; i++) {
          const f = flakes[i];
          const fx = (f.x + t * f.vx + W) % W;
          const fy = (f.y + t * (f.vy * 0.6)) % H;
          ctx.fillRect(fx | 0, fy | 0, 1, 1);
        }

        // Colored distant mountain horizon ridge
        ctx.fillStyle = isDark ? "#0f1c36" : "#93c5fd";
        ctx.fillRect(0, H - 8, W, 8);
        ctx.fillRect(14, H - 12, 42, 4);
        ctx.fillRect(92, H - 11, 56, 3);
        ctx.fillRect(174, H - 13, 48, 5);
        return;
      }

      // 1. Sky backdrop (blended seamlessly with BackgroundController)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 62);
      if (isDark) {
        skyGrad.addColorStop(0, "#06080f");
        skyGrad.addColorStop(0.55, "#0b1120");
        skyGrad.addColorStop(1, "#162033");
      } else {
        skyGrad.addColorStop(0, "#e0f2fe");
        skyGrad.addColorStop(0.55, "#dbeafe");
        skyGrad.addColorStop(1, "#bfdbfe");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Twinkling pixel stars (dark mode) / faint sunbeams (light mode)
      for (const s of stars) {
        const b = 0.25 + 0.7 * Math.abs(Math.sin(t * 0.04 + s.phase));
        ctx.fillStyle = isDark
          ? `rgba(224, 242, 254, ${b.toFixed(2)})`
          : `rgba(255, 255, 255, ${(b * 0.45).toFixed(2)})`;
        ctx.fillRect(s.x, s.y, 1, 1);
      }

      // 3. Glowing Pixel Moon (Dark) / Warm Pixel Sun (Light)
      const mx = 186;
      const my = 16;
      ctx.fillStyle = isDark ? "rgba(186, 230, 253, 0.14)" : "rgba(251, 191, 36, 0.25)";
      ctx.fillRect(mx - 7, my - 7, 15, 15);
      ctx.fillStyle = isDark ? "#f8fafc" : "#fde047";
      ctx.fillRect(mx - 4, my - 4, 9, 9);
      ctx.fillRect(mx - 5, my - 2, 11, 5);
      ctx.fillRect(mx - 2, my - 5, 5, 11);

      // 3b. Distant layered mountain ridge
      ctx.fillStyle = isDark ? "#0f172a" : "#93c5fd";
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
      const wfGrad = ctx.createLinearGradient(0, 30, 0, 88);
      if (season === "spring") {
        // Turquoise / Emerald Alpine Waterfall
        wfGrad.addColorStop(0, isDark ? "#0f766e" : "#0d9488");
        wfGrad.addColorStop(0.5, isDark ? "#14b8a6" : "#2dd4bf");
        wfGrad.addColorStop(0.85, "#5eead4");
        wfGrad.addColorStop(1, "#ccfbf1");
      } else {
        // Cobalt / Cyan / Ice-Blue Waterfall
        wfGrad.addColorStop(0, isDark ? "#1d4ed8" : "#0284c7");
        wfGrad.addColorStop(0.45, isDark ? "#0284c7" : "#0ea5e9");
        wfGrad.addColorStop(0.85, "#38bdf8");
        wfGrad.addColorStop(1, "#e0f2fe");
      }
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

      // Gentle swing oscillation
      const swingDx = Math.round(Math.sin(t * 0.065) * 3);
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

      // Character 1: Woman sitting & swinging on the swing
      const herX = seatX + 1;
      const herY = (seatY | 0) - 9;
      // Legs kicking gently forward
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(herX + 3, herY + 9, 3, 2);
      ctx.fillRect(herX + 5, herY + 10, 2, 2);
      // Warm rose sweater / torso
      ctx.fillStyle = season === "spring" ? "#f59e0b" : "#f43f5e";
      ctx.fillRect(herX + 1, herY + 4, 4, 5);
      // Face
      ctx.fillStyle = "#fed7aa";
      ctx.fillRect(herX + 1, herY + 1, 3, 3);
      // Long chestnut hair
      ctx.fillStyle = "#451a03";
      ctx.fillRect(herX, herY, 4, 2);
      ctx.fillRect(herX, herY + 1, 1, 6);

      // Character 2: Male (You) standing right beside the swing
      const himX = 73;
      const breathY = Math.sin(t * 0.08) > 0.5 ? 1 : 0;
      const himY = 72 + breathY;
      // Dark jeans / legs
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(himX + 1, himY + 10, 2, 5 - breathY);
      ctx.fillRect(himX + 4, himY + 10, 2, 5 - breathY);
      // Cobalt hoodie torso
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(himX, himY + 4, 7, 6);
      // Arm gently reaching toward the swing
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(himX - 2, himY + 5 - (swingDx < 0 ? 1 : 0), 2, 2);
      // Face
      ctx.fillStyle = "#fed7aa";
      ctx.fillRect(himX + 1, himY + 1, 4, 3);
      // Dark hair
      ctx.fillStyle = "#09090b";
      ctx.fillRect(himX + 1, himY, 5, 2);
      ctx.fillRect(himX + 4, himY + 1, 1, 2);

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
      if (now - lastFrame < 40) return; // ~25 FPS crisp retro cadence
      lastFrame = now;
      tick += 1;
      drawFrame(tick);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [isDark, season, variant, H]);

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
          style={{
            imageRendering: "pixelated",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
          }}
          className="w-full h-28 sm:h-32 lg:h-36 object-cover block"
        />
        {children && (
          <div className="relative z-10 -mt-28 sm:-mt-32 lg:-mt-36 h-28 sm:h-32 lg:h-36 px-4 sm:px-6 flex items-center justify-between">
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
      onClick={() => setChatIndex((prev) => (prev + 1) % dialogues.length)}
      className="relative w-full overflow-hidden bg-transparent cursor-pointer select-none group"
      title={isId ? "Klik untuk ganti obrolan" : "Click to cycle chat"}
    >
      {/* Procedural Pixel-Art Waterfall Canvas full-bleed & feathered into background */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        aria-hidden="true"
        style={{
          imageRendering: "pixelated",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 100%)",
        }}
        className="w-full h-60 sm:h-72 lg:h-80 object-cover object-[42%_center] sm:object-center block opacity-95"
      />

      {/* Crisp Pixel-Styled Floating Speech Bubble above the Two Characters */}
      <div
        key={chatIndex}
        className={`pointer-events-none absolute bottom-[42%] z-20 transition-all duration-300 ${
          currentChat.speaker === "her"
            ? "left-[14%] sm:left-[20%]"
            : "left-[24%] sm:left-[28%]"
        }`}
      >
        <div className="relative px-2.5 py-1 rounded-lg bg-card/95 border border-border shadow-md text-[10px] sm:text-[11px] font-mono font-medium text-foreground whitespace-nowrap animate-in fade-in slide-in-from-bottom-1 duration-200">
          {currentChat.text}
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-4 w-2.5 h-2.5 rotate-45 bg-card border-r border-b border-border"
          />
        </div>
      </div>

      {/* Top-Right Interactive Season Pill (Winter ↔ Autumn) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setSeason((prev) => (prev === "winter" ? "spring" : "winter"));
        }}
        className="absolute top-3 right-3 sm:right-5 z-20 px-2.5 py-0.5 rounded-full bg-card/85 hover:bg-card border border-border/80 text-[10px] font-mono font-bold text-foreground tracking-wider uppercase transition-colors cursor-pointer"
        title="Switch pixel-art season"
      >
        {season === "winter" ? "❄ WINTER" : "✦ AUTUMN"} • 25 FPS
      </button>

      {/* Optional Foreground Content Slot */}
      {children && (
        <div className="relative z-10 px-5 sm:px-8 lg:px-10 py-3.5 -mt-16">
          {children}
        </div>
      )}
    </div>
  );
}
