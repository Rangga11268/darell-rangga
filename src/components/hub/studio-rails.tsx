"use client";

import React from "react";

interface StudioRailsProps {
  isId: boolean;
}

/**
 * Architectural outer-gutter backdrop: subtle blueprint dot-grid,
 * vertical hairline guide rails with crosshairs (+), and 2xl margin notes.
 * 100% pure CSS + inline SVG (zero blur, zero GPU lag).
 */
export function StudioRails({ isId }: StudioRailsProps) {
  return (
    <>
      {/* Subtle Blueprint Dot-Grid faded toward center */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 opacity-45 dark:opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 0)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 68% 85% at 50% 45%, transparent 45%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 85% at 50% 45%, transparent 45%, black 100%)",
        }}
      />

      {/* Left Outer Gutter Margin Annotations (2xl+ wide monitors) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden 2xl:flex fixed left-5 top-28 bottom-28 w-36 flex-col justify-between text-[10.5px] font-mono text-muted-foreground/75 select-none z-10"
      >
        <div className="space-y-1.5">
          <span className="block text-[9.5px] tracking-widest uppercase text-muted-foreground/50">
            SYS // 01
          </span>
          <span className="block leading-snug">
            {isId ? "Bekasi, ID" : "Bekasi, ID"}
          </span>
          <span className="block text-[9.5px] text-muted-foreground/50">
            6.2383° S, 106.9756° E
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="leading-tight">
              {isId ? "Mode Awam / Tech" : "Plain / Tech mode"}
            </span>
            <svg viewBox="0 0 28 16" className="w-6 h-4 shrink-0 opacity-70" fill="none">
              <path
                d="M2 12C10 12 16 6 25 4M25 4L20 2M25 4L22 8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-1 text-[9.5px] text-muted-foreground/50">
          <span className="block">REV // 2026.12</span>
          <span className="block">NEXT.JS 15 • REACT 19</span>
        </div>
      </div>

      {/* Right Outer Gutter Margin Annotations (2xl+ wide monitors) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden 2xl:flex fixed right-5 top-28 bottom-28 w-36 flex-col justify-between items-end text-right text-[10.5px] font-mono text-muted-foreground/75 select-none z-10"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-end gap-1.5">
            <svg viewBox="0 0 28 16" className="w-6 h-4 shrink-0 opacity-70" fill="none">
              <path
                d="M26 12C18 12 12 6 3 4M3 4L8 2M3 4L6 8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="leading-tight">
              {isId ? "Klik vinyl 8-bit" : "8-bit LP vinyl"}
            </span>
          </div>
          <span className="block text-[9.5px] text-muted-foreground/50">
            {isId ? "LFC • Neko • Espresso" : "LFC • Neko • Espresso"}
          </span>
        </div>

        <div className="space-y-1">
          <span className="block text-[9.5px] tracking-widest uppercase text-muted-foreground/50">
            GITHUB TELEMETRY
          </span>
          <span className="block">4,000+ commits</span>
          <span className="block text-[9.5px] text-muted-foreground/50">
            SINTA 3 • Juara 1
          </span>
        </div>

        <div className="space-y-1 text-[9.5px] text-muted-foreground/50">
          <span className="block">60 FPS • ZERO BLUR</span>
          <span className="block">STUDIO EDITION</span>
        </div>
      </div>
    </>
  );
}
