"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export function BackgroundController() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? (resolvedTheme || theme || "dark") : "dark";
  const isDark = currentTheme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. Base Editorial Studio Gradient Canvas (Anti-Slop, 0px blur) */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? "linear-gradient(180deg, #0b0c10 0%, #050508 45%, #07080c 100%)"
            : "linear-gradient(180deg, #f3f4f6 0%, #fafafa 40%, #f1f2f4 100%)",
        }}
      />

      {/* 2. Architectural Skylight & Warm Ambient Wash (Visible on Mobile & Desktop, Zero AI-Slop Neon) */}
      <div
        className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? `
              radial-gradient(ellipse 95% 55% at 50% -8%, rgba(148, 163, 184, 0.16), transparent 72%),
              radial-gradient(circle at 85% 22%, rgba(245, 158, 11, 0.06), transparent 48%),
              radial-gradient(circle at 12% 75%, rgba(148, 163, 184, 0.08), transparent 55%)
            `
            : `
              radial-gradient(ellipse 95% 55% at 50% -8%, rgba(15, 23, 42, 0.065), transparent 72%),
              radial-gradient(circle at 88% 18%, rgba(217, 119, 6, 0.055), transparent 46%),
              radial-gradient(circle at 10% 78%, rgba(100, 116, 139, 0.055), transparent 52%)
            `,
        }}
      />

      {/* 3. Subtle Film Grain Texture (Poster Quality, 0 KB external asset) */}
      <div
        className={`absolute inset-0 pointer-events-none mix-blend-overlay ${
          isDark ? "opacity-[0.035]" : "opacity-[0.02]"
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* 4. Top Specular Hairline Edge */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.12), transparent)"
            : "linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.08), transparent)",
        }}
      />
    </div>
  );
}
