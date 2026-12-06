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
const H = 68;

/**
 * Lightweight procedural pixel-art waterfall horizon rendered on a 240x68
 * pixelated HTML5 canvas. Pauses automatically via IntersectionObserver
 * when offscreen (0% idle CPU) and supports Winter / Spring + Day / Night.
 */
export function PixelHorizonCanvas({
  children,
}: {
  children?: React.ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const [season, setSeason] = useState<Season>("winter");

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

    const spray: Particle[] = Array.from({ length: 28 }, (_, i) => ({
      x: 102 + ((i * 13) % 36),
      y: 48 + (i % 8),
      vx: ((i % 7) - 3) * 0.14,
      vy: -(0.12 + (i % 3) * 0.07),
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
      // 1. Sky backdrop (Winter Night vs Winter/Spring Dusk)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 46);
      if (isDark) {
        skyGrad.addColorStop(0, "#060913");
        skyGrad.addColorStop(0.55, "#11182c");
        skyGrad.addColorStop(1, "#1e293b");
      } else if (season === "spring") {
        skyGrad.addColorStop(0, "#1e293b");
        skyGrad.addColorStop(0.55, "#475569");
        skyGrad.addColorStop(1, "#94a3b8");
      } else {
        skyGrad.addColorStop(0, "#0f172a");
        skyGrad.addColorStop(0.6, "#1e293b");
        skyGrad.addColorStop(1, "#475569");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Twinkling pixel stars
      for (const s of stars) {
        const b = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.04 + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${b.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, 1, 1);
      }

      // 3. Glowing Pixel Moon
      const mx = 178;
      const my = 14;
      ctx.fillStyle = "rgba(241, 245, 249, 0.14)";
      ctx.fillRect(mx - 6, my - 6, 13, 13);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(mx - 3, my - 3, 7, 7);
      ctx.fillRect(mx - 4, my - 2, 9, 5);
      ctx.fillRect(mx - 2, my - 4, 5, 9);

      // 4. Distant pine silhouettes along cliff tops
      ctx.fillStyle = isDark ? "#0b1120" : "#1e293b";
      const pineXs = [6, 15, 24, 34, 52, 166, 178, 194, 212, 226];
      for (const px of pineXs) {
        const py = px < 100 ? 18 : 16;
        ctx.fillRect(px, py - 6, 2, 7);
        ctx.fillRect(px - 2, py - 4, 6, 2);
        ctx.fillRect(px - 3, py - 2, 8, 3);
      }

      // 5. Left & Right Rocky Cliffs
      ctx.fillStyle = season === "spring" ? "#3f2e2b" : "#2d2a3e";
      ctx.fillRect(0, 18, 98, 36);
      ctx.fillRect(142, 16, 98, 38);

      // Cliff rock ledges & highlights
      ctx.fillStyle = season === "spring" ? "#5c4033" : "#443c59";
      ctx.fillRect(8, 22, 78, 4);
      ctx.fillRect(14, 32, 66, 3);
      ctx.fillRect(150, 21, 80, 4);
      ctx.fillRect(160, 34, 68, 3);

      // Snow or moss cap on cliff edges
      ctx.fillStyle = season === "spring" ? "#4d7c0f" : "#cbd5e1";
      ctx.fillRect(0, 17, 98, 2);
      ctx.fillRect(142, 15, 98, 2);

      // 6. Cascading Pixel Waterfall (Center x: 98..142)
      const wfGrad = ctx.createLinearGradient(0, 16, 0, 56);
      wfGrad.addColorStop(0, "#60a5fa");
      wfGrad.addColorStop(0.5, "#93c5fd");
      wfGrad.addColorStop(1, "#e0f2fe");
      ctx.fillStyle = wfGrad;
      ctx.fillRect(98, 16, 44, 40);

      // Animated falling water streaks
      for (let i = 0; i < 16; i++) {
        const sx = 100 + ((i * 7) % 40);
        const sy = 16 + ((Math.floor(t * 1.4) + i * 9) % 36);
        const sh = 4 + (i % 4);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.65)" : "rgba(186,230,253,0.5)";
        ctx.fillRect(sx, sy, 1, Math.min(sh, 56 - sy));
      }

      // 7. River & Ground Bank
      ctx.fillStyle = season === "spring" ? "#1e3a2f" : "#1e293b";
      ctx.fillRect(0, 52, W, 16);

      // Shimmering river stream
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(72, 54, 96, 14);
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(84, 56, 72, 10);
      for (let i = 0; i < 10; i++) {
        const rx = 86 + ((i * 11 + Math.floor(t * 0.4)) % 64);
        const ry = 56 + (i % 4) * 3;
        ctx.fillStyle = "rgba(224, 242, 254, 0.55)";
        ctx.fillRect(rx, ry, 5, 1);
      }

      // 8. Left Bank Pixel Tree + Wooden Bench
      // Tree trunk
      ctx.fillStyle = "#451a03";
      ctx.fillRect(36, 36, 3, 18);
      ctx.fillRect(34, 40, 2, 2);
      ctx.fillRect(39, 39, 2, 2);
      // Canopy (Snowy blue-white in Winter, Sakura pink in Spring)
      ctx.fillStyle = season === "spring" ? "#f472b6" : "#94a3b8";
      ctx.fillRect(28, 25, 19, 12);
      ctx.fillRect(31, 22, 13, 16);
      ctx.fillStyle = season === "spring" ? "#fbcfe8" : "#e2e8f0";
      ctx.fillRect(30, 24, 12, 7);
      ctx.fillRect(34, 22, 7, 4);

      // Tiny wooden bench next to tree
      ctx.fillStyle = "#78350f";
      ctx.fillRect(52, 48, 12, 2);
      ctx.fillRect(53, 50, 1, 3);
      ctx.fillRect(62, 50, 1, 3);

      // 9. Mist / Spray particles at waterfall base
      for (const sp of spray) {
        const px = (sp.x + Math.sin(t * 0.08 + sp.phase) * 4) | 0;
        const py = (50 - ((t * 0.25 + sp.phase * 3) % 7)) | 0;
        ctx.fillStyle = "rgba(241, 245, 249, 0.5)";
        ctx.fillRect(px, py, sp.size, 1);
      }

      // 10. Drifting Snowflakes / Spring Sakura Petals
      ctx.fillStyle =
        season === "spring" ? "rgba(249, 168, 212, 0.85)" : "rgba(248, 250, 252, 0.8)";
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
  }, [isDark, season]);

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl overflow-hidden border border-zinc-800/85 bg-[#060913] text-zinc-100 shadow-md"
    >
      {/* Procedural Pixel-Art Waterfall Canvas */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        aria-hidden="true"
        style={{ imageRendering: "pixelated" }}
        className="w-full h-28 sm:h-32 object-cover block opacity-90"
      />

      {/* Subtle Bottom Scrim for Crisp Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
      />

      {/* Top-Right Interactive Season Pill (Winter ↔ Spring) */}
      <button
        type="button"
        onClick={() =>
          setSeason((prev) => (prev === "winter" ? "spring" : "winter"))
        }
        className="absolute top-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-black/55 hover:bg-black/75 border border-white/20 text-[10px] font-mono font-bold text-zinc-100 tracking-wider uppercase transition-colors cursor-pointer"
        title="Switch pixel-art season"
      >
        {season === "winter" ? "❄ WINTER" : "🌸 SPRING"} • 25 FPS
      </button>

      {/* Foreground Content Slot */}
      <div className="relative z-10 px-5 py-3.5 -mt-14">{children}</div>
    </div>
  );
}
