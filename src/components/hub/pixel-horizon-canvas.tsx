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
      if (variant === "sky") {
        // Sky gradient matched seamlessly to page background
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
        if (isDark) {
          skyGrad.addColorStop(0, "#0b0c10");
          skyGrad.addColorStop(0.6, "#090b12");
          skyGrad.addColorStop(1, "#050508");
        } else {
          skyGrad.addColorStop(0, "#dbeafe");
          skyGrad.addColorStop(0.55, "#eef2f6");
          skyGrad.addColorStop(1, "#f5f6f8");
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        if (isDark) {
          // Twinkling stars
          for (const s of stars) {
            const b = 0.25 + 0.75 * Math.abs(Math.sin(t * 0.04 + s.phase));
            ctx.fillStyle = `rgba(244, 244, 245, ${b.toFixed(2)})`;
            ctx.fillRect(s.x, (s.y * 2.1) % (H - 8), 1, 1);
          }

          // Pixel Moon + Crescent Halo
          const mx = 192;
          const my = 20;
          ctx.fillStyle = "rgba(250, 250, 250, 0.12)";
          ctx.fillRect(mx - 8, my - 8, 17, 17);
          ctx.fillStyle = "#fafafa";
          ctx.fillRect(mx - 4, my - 4, 9, 9);
          ctx.fillRect(mx - 5, my - 2, 11, 5);
          ctx.fillRect(mx - 2, my - 5, 5, 11);
          ctx.fillStyle = "#d4d4d8";
          ctx.fillRect(mx + 1, my - 2, 2, 2);
          ctx.fillRect(mx - 2, my + 1, 1, 2);
        } else {
          // Warm Pixel Sun + Rays
          const sx = 192;
          const sy = 20;
          const pulse = Math.sin(t * 0.05) > 0 ? 1 : 0;
          ctx.fillStyle = "rgba(251, 191, 36, 0.22)";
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
            ? "rgba(148, 163, 184, 0.16)"
            : "rgba(255, 255, 255, 0.85)";
          ctx.fillRect(cx | 0, c.y, c.w, 6);
          ctx.fillRect((cx + 4) | 0, c.y - 3, c.w - 8, 4);
          ctx.fillRect((cx + 8) | 0, c.y - 5, c.w - 16, 3);
        }

        // Subtle drifting snow / sparkles
        ctx.fillStyle = isDark
          ? "rgba(250, 250, 250, 0.55)"
          : "rgba(255, 255, 255, 0.65)";
        for (let i = 0; i < 18; i++) {
          const f = flakes[i];
          const fx = (f.x + t * f.vx + W) % W;
          const fy = (f.y + t * (f.vy * 0.6)) % H;
          ctx.fillRect(fx | 0, fy | 0, 1, 1);
        }

        // Soft horizon ridge blended into background
        ctx.fillStyle = isDark ? "#08090e" : "#e2e8f0";
        ctx.fillRect(0, H - 8, W, 8);
        ctx.fillRect(14, H - 12, 42, 4);
        ctx.fillRect(92, H - 11, 56, 3);
        ctx.fillRect(174, H - 13, 48, 5);
        return;
      }

      // 1. Sky backdrop (blended seamlessly with BackgroundController)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 48);
      if (isDark) {
        skyGrad.addColorStop(0, "#07080c");
        skyGrad.addColorStop(0.55, "#0d1018");
        skyGrad.addColorStop(1, "#161a24");
      } else {
        skyGrad.addColorStop(0, "#f3f4f6");
        skyGrad.addColorStop(0.55, "#e4e4e7");
        skyGrad.addColorStop(1, "#d4d4d8");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Twinkling pixel stars (dark mode) / faint dust motes (light mode)
      for (const s of stars) {
        const b = 0.25 + 0.65 * Math.abs(Math.sin(t * 0.04 + s.phase));
        ctx.fillStyle = isDark
          ? `rgba(228, 228, 231, ${b.toFixed(2)})`
          : `rgba(82, 82, 91, ${(b * 0.35).toFixed(2)})`;
        ctx.fillRect(s.x, s.y, 1, 1);
      }

      // 3. Glowing Pixel Moon (Dark) / Soft Sun Disc (Light)
      const mx = 178;
      const my = 14;
      ctx.fillStyle = isDark ? "rgba(250, 250, 250, 0.1)" : "rgba(24, 24, 27, 0.08)";
      ctx.fillRect(mx - 6, my - 6, 13, 13);
      ctx.fillStyle = isDark ? "#fafafa" : "#ffffff";
      ctx.fillRect(mx - 3, my - 3, 7, 7);
      ctx.fillRect(mx - 4, my - 2, 9, 5);
      ctx.fillRect(mx - 2, my - 4, 5, 9);

      // 4. Distant pine silhouettes along cliff tops
      ctx.fillStyle = isDark ? "#09090b" : "#3f3f46";
      const pineXs = [6, 15, 24, 34, 52, 166, 178, 194, 212, 226];
      for (const px of pineXs) {
        const py = px < 100 ? 18 : 16;
        ctx.fillRect(px, py - 6, 2, 7);
        ctx.fillRect(px - 2, py - 4, 6, 2);
        ctx.fillRect(px - 3, py - 2, 8, 3);
      }

      // 5. Left & Right Rocky Cliffs (Zinc / Charcoal Editorial Palette)
      ctx.fillStyle = isDark ? "#18181b" : "#3f3f46";
      ctx.fillRect(0, 18, 98, 36);
      ctx.fillRect(142, 16, 98, 38);

      // Cliff rock ledges & highlights
      ctx.fillStyle = isDark ? "#27272a" : "#52525b";
      ctx.fillRect(8, 22, 78, 4);
      ctx.fillRect(14, 32, 66, 3);
      ctx.fillRect(150, 21, 80, 4);
      ctx.fillRect(160, 34, 68, 3);

      // Snow (Winter) or Muted Emerald Moss (Spring) cap on cliff edges
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#059669"
            : "#10b981"
          : isDark
            ? "#a1a1aa"
            : "#fafafa";
      ctx.fillRect(0, 17, 98, 2);
      ctx.fillRect(142, 15, 98, 2);

      // 6. Cascading Silver-Slate Pixel Waterfall (Center x: 98..142)
      const wfGrad = ctx.createLinearGradient(0, 16, 0, 56);
      if (isDark) {
        wfGrad.addColorStop(0, "#3f3f46");
        wfGrad.addColorStop(0.5, "#71717a");
        wfGrad.addColorStop(1, "#d4d4d8");
      } else {
        wfGrad.addColorStop(0, "#71717a");
        wfGrad.addColorStop(0.5, "#a1a1aa");
        wfGrad.addColorStop(1, "#fafafa");
      }
      ctx.fillStyle = wfGrad;
      ctx.fillRect(98, 16, 44, 40);

      // Animated falling water streaks
      for (let i = 0; i < 16; i++) {
        const sx = 100 + ((i * 7) % 40);
        const sy = 16 + ((Math.floor(t * 1.4) + i * 9) % 36);
        const sh = 4 + (i % 4);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.6)" : "rgba(228,228,231,0.4)";
        ctx.fillRect(sx, sy, 1, Math.min(sh, 56 - sy));
      }

      // 7. River & Ground Bank
      ctx.fillStyle = isDark ? "#09090b" : "#27272a";
      ctx.fillRect(0, 52, W, 16);

      // Shimmering slate-silver river stream
      ctx.fillStyle = isDark ? "#18181b" : "#3f3f46";
      ctx.fillRect(72, 54, 96, 14);
      ctx.fillStyle = isDark ? "#27272a" : "#52525b";
      ctx.fillRect(84, 56, 72, 10);
      for (let i = 0; i < 10; i++) {
        const rx = 86 + ((i * 11 + Math.floor(t * 0.4)) % 64);
        const ry = 56 + (i % 4) * 3;
        ctx.fillStyle = "rgba(244, 244, 245, 0.45)";
        ctx.fillRect(rx, ry, 5, 1);
      }

      // 8. Left Bank Pixel Tree + Wooden Bench
      ctx.fillStyle = isDark ? "#27272a" : "#18181b";
      ctx.fillRect(36, 36, 3, 18);
      ctx.fillRect(34, 40, 2, 2);
      ctx.fillRect(39, 39, 2, 2);

      // Canopy (Silver Frost in Winter, Muted Amber/Crimson in Spring)
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#b45309"
            : "#d97706"
          : isDark
            ? "#71717a"
            : "#a1a1aa";
      ctx.fillRect(28, 25, 19, 12);
      ctx.fillRect(31, 22, 13, 16);
      ctx.fillStyle =
        season === "spring"
          ? isDark
            ? "#f59e0b"
            : "#fbbf24"
          : isDark
            ? "#e4e4e7"
            : "#fafafa";
      ctx.fillRect(30, 24, 12, 7);
      ctx.fillRect(34, 22, 7, 4);

      // Tiny bench next to tree
      ctx.fillStyle = isDark ? "#52525b" : "#71717a";
      ctx.fillRect(52, 48, 12, 2);
      ctx.fillRect(53, 50, 1, 3);
      ctx.fillRect(62, 50, 1, 3);

      // 9. Mist / Spray particles at waterfall base
      for (const sp of spray) {
        const px = (sp.x + Math.sin(t * 0.08 + sp.phase) * 4) | 0;
        const py = (50 - ((t * 0.25 + sp.phase * 3) % 7)) | 0;
        ctx.fillStyle = "rgba(250, 250, 250, 0.55)";
        ctx.fillRect(px, py, sp.size, 1);
      }

      // 10. Drifting Snowflakes (Winter) / Warm Amber Fireflies (Spring)
      ctx.fillStyle =
        season === "spring"
          ? "rgba(251, 191, 36, 0.85)"
          : "rgba(250, 250, 250, 0.8)";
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
  }, [isDark, season, variant]);

  if (variant === "sky") {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-transparent ${className}`}
      >
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          aria-hidden="true"
          style={{
            imageRendering: "pixelated",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 65%, transparent 100%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 65%, transparent 100%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
          className="w-full h-24 sm:h-28 object-cover block"
        />
        {children && (
          <div className="relative z-10 -mt-24 sm:-mt-28 h-24 sm:h-28 px-3.5 flex items-center justify-between">
            {children}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden bg-transparent"
    >
      {/* Procedural Pixel-Art Waterfall Canvas feathered into background */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        aria-hidden="true"
        style={{
          imageRendering: "pixelated",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 84%, transparent 100%), linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 84%, transparent 100%), linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
        className="w-full h-28 sm:h-32 object-cover block opacity-90"
      />

      {/* Top-Right Interactive Season Pill (Winter ↔ Autumn) */}
      <button
        type="button"
        onClick={() =>
          setSeason((prev) => (prev === "winter" ? "spring" : "winter"))
        }
        className="absolute top-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-card/85 hover:bg-card border border-border/80 text-[10px] font-mono font-bold text-foreground tracking-wider uppercase transition-colors cursor-pointer"
        title="Switch pixel-art season"
      >
        {season === "winter" ? "❄ WINTER" : "✦ AUTUMN"} • 25 FPS
      </button>

      {/* Foreground Content Slot */}
      <div className="relative z-10 px-4 sm:px-5 py-3 -mt-14">{children}</div>
    </div>
  );
}
