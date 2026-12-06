"use client";

import React, { useEffect, useState } from "react";
import {
  playCatMeow,
  playCoffeeClink,
  playLiverpoolChime,
  playMicroTick,
  startLoFiLoop,
  stopLoFiLoop,
} from "@/lib/sound";

interface HobbyDeskHeaderProps {
  isId: boolean;
  onOpenCommand: () => void;
  onJumpTelemetry: () => void;
}

const CAT_LINES_EN = ["meow ~", "purr...", "ynwa!", "nap time"];
const CAT_LINES_ID = ["meong ~", "purr...", "ynwa!", "ngopi dulu"];

/**
 * Interactive Off-Duty Desk Header featuring custom die-cut SVG stickers
 * for Music (Vinyl), Liverpool FC, Cat mascot, Espresso cup, and 3D Keycaps.
 */
export function HobbyDeskHeader({
  isId,
  onOpenCommand,
  onJumpTelemetry,
}: HobbyDeskHeaderProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [lfcBurst, setLfcBurst] = useState(false);
  const [catClickCount, setCatClickCount] = useState(0);
  const [catBubble, setCatBubble] = useState<string | null>(null);
  const [coffeePop, setCoffeePop] = useState(false);
  const [statusNote, setStatusNote] = useState<string>(
    isId
      ? "Klik stiker meja untuk animasi & suara"
      : "Click any desk sticker to interact",
  );

  useEffect(() => {
    return () => {
      stopLoFiLoop();
    };
  }, []);

  const handleToggleMusic = () => {
    playMicroTick();
    if (isPlaying) {
      stopLoFiLoop();
      setIsPlaying(false);
      setStatusNote(isId ? "Musik dijeda" : "Vinyl paused");
    } else {
      startLoFiLoop();
      setIsPlaying(true);
      setStatusNote("♪ Late-Night Coding Lo-Fi");
    }
  };

  const handleLiverpoolClick = () => {
    playLiverpoolChime();
    setLfcBurst(true);
    setStatusNote("YNWA • Liverpool FC Since Day 1");
    window.setTimeout(() => setLfcBurst(false), 650);
  };

  const handleCatClick = () => {
    playCatMeow();
    const next = catClickCount + 1;
    setCatClickCount(next);
    const lines = isId ? CAT_LINES_ID : CAT_LINES_EN;
    const line = lines[next % lines.length];
    setCatBubble(line);
    setStatusNote(isId ? `Kucing: "${line}"` : `Cat: "${line}"`);
    window.setTimeout(() => setCatBubble(null), 1500);
  };

  const handleCoffeeClick = () => {
    playCoffeeClink();
    setCoffeePop(true);
    setStatusNote(isId ? "Bahan Bakar: Espresso 100%" : "Fuel: 100% Espresso");
    window.setTimeout(() => setCoffeePop(false), 550);
  };

  return (
    <div
      className="relative rounded-2xl border border-border/75 bg-card/55 px-4 py-3 overflow-visible"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 8%, transparent) 1px, transparent 0)",
        backgroundSize: "16px 16px",
      }}
    >
      {/* Top Micro Status Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border/50 text-[10.5px] font-mono">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
          <span className="uppercase tracking-widest font-bold">
            OFF_DUTY // DESK
          </span>
        </div>

        <span className="px-2 py-0.5 rounded-md bg-background/80 border border-border/60 text-foreground/90 tabular-nums truncate max-w-[240px] sm:max-w-none">
          {statusNote}
        </span>
      </div>

      {/* Interactive Desk Stickers Row */}
      <div className="pt-3 flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-end gap-3 sm:gap-4 flex-wrap">
          {/* 1. MUSIC: 3D Vinyl Turntable + Live Equalizer */}
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isPlaying ? "Pause Lo-Fi Music" : "Play Lo-Fi Music"}
            className="group relative flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-background border border-border/80 shadow-[0_3px_0_0_var(--border),0_6px_12px_-3px_rgba(0,0,0,0.16)] hover:-translate-y-1 active:translate-y-0 transition-transform cursor-pointer"
          >
            <svg
              viewBox="0 0 40 40"
              className={`w-8 h-8 shrink-0 transition-transform duration-500 ${
                isPlaying ? "animate-[spin_3s_linear_infinite]" : "group-hover:rotate-12"
              }`}
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="18" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
              <circle cx="20" cy="20" r="14" fill="none" stroke="#27272a" strokeWidth="0.9" />
              <circle cx="20" cy="20" r="10" fill="none" stroke="#27272a" strokeWidth="0.9" />
              <circle cx="20" cy="20" r="6" fill="#f59e0b" />
              <circle cx="20" cy="20" r="2" fill="#fafafa" />
            </svg>

            <div className="flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold text-foreground leading-none">
                {isPlaying ? "PLAYING" : "LO-FI"}
              </span>
              {/* 4-bar Equalizer */}
              <div className="flex items-end gap-[2px] h-3 mt-1">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[3px] rounded-full bg-foreground/80 transition-all ${
                      isPlaying ? "animate-pulse" : ""
                    }`}
                    style={{
                      height: isPlaying
                        ? `${[10, 6, 12, 8][bar]}px`
                        : `${[4, 7, 5, 3][bar]}px`,
                      animationDelay: `${bar * 120}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          </button>

          {/* 2. LIVERPOOL FC: Die-Cut Crest & Anfield Scarf */}
          <button
            type="button"
            onClick={handleLiverpoolClick}
            aria-label="Liverpool FC — You'll Never Walk Alone"
            className={`group relative flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-background border border-border/80 shadow-[0_3px_0_0_var(--border),0_6px_12px_-3px_rgba(0,0,0,0.16)] hover:-translate-y-1 active:translate-y-0 transition-transform cursor-pointer ${
              lfcBurst ? "scale-110 -rotate-2" : ""
            }`}
          >
            {/* Crimson/Gold Confetti Burst */}
            {lfcBurst && (
              <span className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="absolute -top-2 left-2 w-1.5 h-1.5 rounded-full bg-[#C8102E] animate-ping" />
                <span className="absolute -top-3 right-3 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                <span className="absolute -bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-[#C8102E] animate-ping" />
              </span>
            )}

            <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
              {/* Shield */}
              <path
                d="M18 3L30 7.5V17.5C30 25 24.5 30.5 18 33C11.5 30.5 6 25 6 17.5V7.5L18 3Z"
                fill="#C8102E"
                stroke="#fafafa"
                strokeWidth="1.5"
              />
              {/* Gold inner trim */}
              <path
                d="M18 6L27 9.4V17.2C27 23 22.8 27.4 18 29.6C13.2 27.4 9 23 9 17.2V9.4L18 6Z"
                fill="none"
                stroke="#F6EB61"
                strokeWidth="1"
                strokeOpacity="0.9"
              />
              {/* Minimalist Liverbird / Flame crest */}
              <path
                d="M18 10.5C16.2 12.4 15.3 14.3 15.8 16.5C14.5 16.1 13.7 15.1 13.5 14C12.3 16 12.6 18.8 14.5 20.5C13.8 21.8 14.3 23.4 15.7 24.2H20.3C21.7 23.4 22.2 21.8 21.5 20.5C23.4 18.8 23.7 16 22.5 14C22.3 15.1 21.5 16.1 20.2 16.5C20.7 14.3 19.8 12.4 18 10.5Z"
                fill="#F6EB61"
              />
            </svg>

            <div className="flex flex-col items-start leading-none">
              <span className="text-[10.5px] font-mono font-bold text-[#C8102E] dark:text-rose-400">
                LFC
              </span>
              <span className="text-[9.5px] font-mono text-muted-foreground mt-0.5">
                YNWA
              </span>
            </div>
          </button>

          {/* 3. CAT MASCOT: Expressive Die-Cut Sticker */}
          <button
            type="button"
            onClick={handleCatClick}
            aria-label="Pet the cat mascot"
            className="group relative flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-background border border-border/80 shadow-[0_3px_0_0_var(--border),0_6px_12px_-3px_rgba(0,0,0,0.16)] hover:-translate-y-1 active:translate-y-0 transition-transform cursor-pointer"
          >
            {catBubble && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-foreground text-background text-[10px] font-mono font-bold whitespace-nowrap shadow-sm animate-bounce">
                {catBubble}
              </span>
            )}

            <svg
              viewBox="0 0 38 38"
              className={`w-7 h-7 shrink-0 transition-transform duration-200 ${
                catBubble ? "-rotate-6 scale-110" : "group-hover:rotate-6"
              }`}
              aria-hidden="true"
            >
              {/* Ears */}
              <path d="M8 15L10 6L16 11Z" fill="#f59e0b" stroke="#18181b" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M30 15L28 6L22 11Z" fill="#f59e0b" stroke="#18181b" strokeWidth="1.2" strokeLinejoin="round" />
              {/* Inner ears */}
              <path d="M10.5 13.5L11.5 8.5L14.5 11.5Z" fill="#fda4af" />
              <path d="M27.5 13.5L26.5 8.5L23.5 11.5Z" fill="#fda4af" />
              {/* Head */}
              <ellipse cx="19" cy="21" rx="11.5" ry="10" fill="#fbbf24" stroke="#18181b" strokeWidth="1.3" />
              {/* Eyes */}
              <circle cx="14.8" cy="19.5" r="1.6" fill="#18181b" />
              <circle cx="23.2" cy="19.5" r="1.6" fill="#18181b" />
              <circle cx="15.3" cy="19" r="0.5" fill="#ffffff" />
              <circle cx="23.7" cy="19" r="0.5" fill="#ffffff" />
              {/* Nose & Mouth */}
              <path d="M18 22.5L20 22.5L19 23.8Z" fill="#f43f5e" />
              <path d="M16.5 24.8Q19 26.5 19 24Q19 26.5 21.5 24.8" fill="none" stroke="#18181b" strokeWidth="1.1" strokeLinecap="round" />
              {/* Whiskers */}
              <path d="M6 20H11M6.5 23H11M27 20H32M27 23H31.5" stroke="#18181b" strokeWidth="1" strokeLinecap="round" />
            </svg>

            <div className="flex flex-col items-start leading-none">
              <span className="text-[10.5px] font-mono font-bold text-foreground">
                NEKO
              </span>
              <span className="text-[9.5px] font-mono text-muted-foreground mt-0.5">
                {catClickCount > 0 ? `×${catClickCount}` : "pet me"}
              </span>
            </div>
          </button>

          {/* 4. SUPPORTING ASSET: 3D Espresso Cup */}
          <button
            type="button"
            onClick={handleCoffeeClick}
            aria-label="Espresso Fuel"
            className={`group relative hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-background border border-border/80 shadow-[0_3px_0_0_var(--border),0_6px_12px_-3px_rgba(0,0,0,0.16)] hover:-translate-y-1 active:translate-y-0 transition-transform cursor-pointer ${
              coffeePop ? "scale-105" : ""
            }`}
          >
            <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
              {/* Steam wisps */}
              <path
                d="M13 10C13 8 15 7.5 14.5 5.5M19 9.5C19 7.5 21 7 20.5 5"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Cup body */}
              <path
                d="M8 14H24V22C24 26.4183 20.4183 30 16 30C11.5817 30 8 26.4183 8 22V14Z"
                fill="#fafafa"
                stroke="#18181b"
                strokeWidth="1.4"
              />
              {/* Coffee surface */}
              <ellipse cx="16" cy="14" rx="8" ry="2.2" fill="#78350f" stroke="#18181b" strokeWidth="1.2" />
              {/* Handle */}
              <path
                d="M24 16.5H26.5C28.1569 16.5 29.5 17.8431 29.5 19.5C29.5 21.1569 28.1569 22.5 26.5 22.5H24"
                fill="none"
                stroke="#18181b"
                strokeWidth="1.4"
              />
            </svg>
            <span className="text-[10px] font-mono font-bold text-muted-foreground">
              BREW
            </span>
          </button>
        </div>

        {/* 5. SUPPORTING ASSET: Tactile 3D Keycap Cluster */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              playMicroTick();
              onOpenCommand();
            }}
            title={isId ? "Buka Command Palette (⌘K)" : "Open Command Palette (⌘K)"}
            className="px-2.5 py-1.5 rounded-lg bg-gradient-to-b from-card to-muted border border-border/90 text-[11px] font-mono font-bold text-foreground shadow-[0_3px_0_0_var(--border),0_6px_12px_-2px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--border)] transition-all cursor-pointer"
          >
            ⌘K
          </button>
          <button
            type="button"
            onClick={() => {
              playMicroTick();
              onJumpTelemetry();
            }}
            title={isId ? "Lompat ke Telemetri" : "Jump to Telemetry"}
            className="px-2.5 py-1.5 rounded-lg bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700/80 text-[11px] font-mono font-bold text-emerald-400 shadow-[0_3px_0_0_#27272a,0_6px_12px_-2px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#27272a] transition-all cursor-pointer"
          >
            &gt;_
          </button>
        </div>
      </div>
    </div>
  );
}
