"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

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
const WATERFALL_H = 92;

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
  const isDark = resolvedTheme !== "light";
  const [season, setSeason] = useState<Season>("winter");
  const H = variant === "waterfall" ? WATERFALL_H : SKY_H;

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
      ctx.fillRect(0, 32, 94, 42);
      ctx.fillRect(146, 30, 94, 44);

      // Cliff rock ledges & highlights
      ctx.fillStyle = isDark ? "#1e293b" : "#475569";
      ctx.fillRect(8, 38, 76, 5);
      ctx.fillRect(14, 52, 66, 4);
      ctx.fillRect(154, 36, 78, 5);
      ctx.fillRect(162, 52, 68, 4);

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

      // 6. Colored Cascading Pixel Waterfall (Center x: 94..146, y: 30..74)
      const wfGrad = ctx.createLinearGradient(0, 30, 0, 74);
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
      ctx.fillRect(94, 30, 52, 44);

      // Secondary narrow side cascade on right cliff
      ctx.fillStyle = season === "spring" ? "#2dd4bf" : "#38bdf8";
      ctx.fillRect(150, 31, 5, 41);

      // Animated falling water streaks & foam
      for (let i = 0; i < 20; i++) {
        const sx = 96 + ((i * 7) % 48);
        const sy = 30 + ((Math.floor(t * 1.4) + i * 9) % 40);
        const sh = 5 + (i % 5);
        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(255,255,255,0.85)"
            : season === "spring"
              ? "rgba(153,246,228,0.55)"
              : "rgba(186,230,253,0.6)";
        ctx.fillRect(sx, sy, 1, Math.min(sh, 74 - sy));
      }

      // 7. Colored River Pool & Ground Bank
      ctx.fillStyle = isDark ? "#090d16" : "#1e293b";
      ctx.fillRect(0, 70, W, 22);

      // Shimmering colored river stream
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#134e4a"
            : "#0f766e"
          : isDark
            ? "#0c4a6e"
            : "#0369a1";
      ctx.fillRect(58, 72, 124, 20);
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#0d9488"
            : "#14b8a6"
          : isDark
            ? "#0284c7"
            : "#0ea5e9";
      ctx.fillRect(74, 74, 92, 14);

      for (let i = 0; i < 14; i++) {
        const rx = 74 + ((i * 11 + Math.floor(t * 0.45)) % 88);
        const ry = 74 + (i % 5) * 3;
        ctx.fillStyle =
          season === "spring"
            ? "rgba(204, 251, 241, 0.65)"
            : "rgba(224, 242, 254, 0.7)";
        ctx.fillRect(rx, ry, 6, 1);
      }

      // 8. Left Bank Pixel Tree + Wooden Bench + Warm Lantern
      ctx.fillStyle = isDark ? "#27272a" : "#18181b";
      ctx.fillRect(34, 52, 3, 20);
      ctx.fillRect(32, 56, 2, 2);
      ctx.fillRect(37, 55, 2, 2);

      // Canopy (Silver-Blue Frost in Winter, Amber/Gold in Autumn)
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#b45309"
            : "#d97706"
          : isDark
            ? "#64748b"
            : "#94a3b8";
      ctx.fillRect(26, 40, 19, 13);
      ctx.fillRect(29, 37, 13, 17);
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#f59e0b"
            : "#fbbf24"
          : isDark
            ? "#e2e8f0"
            : "#f8fafc";
      ctx.fillRect(28, 39, 12, 7);
      ctx.fillRect(32, 37, 7, 4);

      // Tiny bench next to tree + warm glowing pixel lantern
      ctx.fillStyle = isDark ? "#475569" : "#64748b";
      ctx.fillRect(50, 66, 12, 2);
      ctx.fillRect(51, 68, 1, 3);
      ctx.fillRect(60, 68, 1, 3);
      // Lantern glow
      const lanternPulse = Math.sin(t * 0.12) > 0 ? 0.32 : 0.22;
      ctx.fillStyle = `rgba(251, 191, 36, ${lanternPulse})`;
      ctx.fillRect(44, 62, 5, 5);
      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(46, 64, 1, 2);

      // Right Cliff Cozy Pixel Cabin with warm lit window
      ctx.fillStyle = isDark ? "#1e293b" : "#334155";
      ctx.fillRect(184, 58, 16, 12);
      ctx.fillStyle = isDark ? "#334155" : "#475569";
      ctx.fillRect(182, 56, 20, 3);
      ctx.fillRect(185, 54, 14, 2);
      ctx.fillStyle = "#fde047";
      ctx.fillRect(188, 62, 3, 3);
      ctx.fillRect(194, 62, 3, 3);

      // 9. Colored Mist / Spray particles at waterfall base
      for (const sp of spray) {
        const px = (sp.x + Math.sin(t * 0.08 + sp.phase) * 5) | 0;
        const py = (72 - ((t * 0.25 + sp.phase * 3) % 9)) | 0;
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

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-transparent"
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
            "linear-gradient(to bottom, transparent 0%, black 18%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 90%, transparent 100%)",
        }}
        className="w-full h-48 sm:h-56 lg:h-64 object-cover block opacity-95"
      />

      {/* Top-Right Interactive Season Pill (Winter ↔ Autumn) */}
      <button
        type="button"
        onClick={() =>
          setSeason((prev) => (prev === "winter" ? "spring" : "winter"))
        }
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
