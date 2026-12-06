"use client";

import React, { useRef, useState } from "react";
import { playMicroTick } from "@/lib/sound";

interface Tactile3DIconProps {
  children: React.ReactNode;
  accentClassName?: string;
  size?: "sm" | "md";
  label?: string;
  onClick?: () => void;
}

/**
 * Lightweight GPU-accelerated CSS 3D tactile icon badge.
 * Uses pure CSS perspective + pointer tilt without WebGL overhead.
 */
export function Tactile3DIcon({
  children,
  accentClassName = "from-card via-muted/80 to-muted",
  size = "md",
  label,
  onClick,
}: Tactile3DIconProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 24,
      ry: px * 24,
      hovered: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  const dims = size === "sm" ? "w-8 h-8 rounded-xl" : "w-10 h-10 rounded-xl";

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onClick={() => {
        playMicroTick();
        onClick?.();
      }}
      style={{
        transform: `perspective(420px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.hovered ? -2 : 0}px)`,
        transformStyle: "preserve-3d",
      }}
      className={`relative ${dims} inline-flex items-center justify-center bg-gradient-to-b ${accentClassName} border border-border/80 shadow-[0_4px_0_0_var(--border),0_8px_16px_-4px_rgba(0,0,0,0.18)] active:translate-y-[2px] active:shadow-[0_2px_0_0_var(--border)] transition-[transform,box-shadow] duration-150 ease-out cursor-pointer select-none group`}
    >
      {/* Top specular glass rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
      />
      {/* Raised 3D inner glyph */}
      <span
        style={{ transform: "translateZ(10px)" }}
        className="relative flex items-center justify-center text-foreground transition-transform duration-150 group-hover:scale-110"
      >
        {children}
      </span>
    </button>
  );
}

/**
 * Illustrated 3D tilted open folder icon with layered paper tabs
 * (inspired by soumyachakraborty.dev work-year folders).
 */
export function Folder3DIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} drop-shadow-[0_4px_6px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-rotate-6 hover:scale-105`}
      aria-hidden="true"
    >
      {/* Back folder body */}
      <path
        d="M4 9.5C4 7.84315 5.34315 6.5 7 6.5H13.2C14.1 6.5 14.95 6.9 15.5 7.6L17 9.5H29C30.6569 9.5 32 10.8431 32 12.5V26.5C32 28.1569 30.6569 29.5 29 29.5H7C5.34315 29.5 4 28.1569 4 26.5V9.5Z"
        fill="url(#folderBack)"
        stroke="currentColor"
        strokeOpacity="0.18"
      />
      {/* Layered paper sheet 1 */}
      <rect
        x="7.5"
        y="10.5"
        width="21"
        height="13"
        rx="2"
        transform="rotate(-3 7.5 10.5)"
        fill="#fafafa"
        stroke="#d4d4d8"
        strokeWidth="0.8"
      />
      {/* Red/amber accent tab on paper */}
      <rect
        x="10.5"
        y="11.5"
        width="7"
        height="1.8"
        rx="0.9"
        transform="rotate(-3 10.5 11.5)"
        fill="#f59e0b"
      />
      {/* Front tilted folder flap */}
      <path
        d="M3.5 15.2C3.5 13.7088 4.70883 12.5 6.2 12.5H30.8C32.2912 12.5 33.4 13.85 33.1 15.3L30.8 27C30.55 28.45 29.3 29.5 27.8 29.5H6.5C4.84315 29.5 3.5 28.1569 3.5 26.5V15.2Z"
        fill="url(#folderFront)"
        stroke="currentColor"
        strokeOpacity="0.22"
      />
      {/* Specular top rim on flap */}
      <path
        d="M6.2 13.2H30.5"
        stroke="white"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="folderBack" x1="4" y1="6.5" x2="32" y2="29.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d4d4d8" />
          <stop offset="1" stopColor="#71717a" />
        </linearGradient>
        <linearGradient id="folderFront" x1="3.5" y1="12.5" x2="31" y2="29.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e4e4e7" />
          <stop offset="1" stopColor="#a1a1aa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Tactile 3D die-cut keycap sticker (triggers Command Palette on click).
 */
export function Keycap3DSticker({
  onClick,
  label = "Open Command Palette",
}: {
  onClick?: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        playMicroTick();
        onClick?.();
      }}
      title={label}
      aria-label={label}
      className="group relative inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-b from-card to-muted border border-border/90 text-[11px] font-mono font-bold text-foreground shadow-[0_3px_0_0_var(--border),0_6px_12px_-2px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--border)] transition-all cursor-pointer select-none"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
      />
      <span>⌘K</span>
    </button>
  );
}

/**
 * Tactile 3D terminal sticker badge (triggers stress test or scrolls to telemetry).
 */
export function Terminal3DSticker({
  onClick,
  label = "Jump to Telemetry",
}: {
  onClick?: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        playMicroTick();
        onClick?.();
      }}
      title={label}
      aria-label={label}
      className="group relative inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-b from-zinc-800 to-zinc-950 dark:from-zinc-800 dark:to-black border border-zinc-700/80 text-[11px] font-mono font-bold text-emerald-400 shadow-[0_3px_0_0_#27272a,0_6px_12px_-2px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#27272a] transition-all cursor-pointer select-none"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <span>&gt;_</span>
    </button>
  );
}
