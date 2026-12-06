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

const CAT_LINES_EN = ["meow ~", "purr...", "ynwa!", "nap time", "feed me?"];
const CAT_LINES_ID = ["meong ~", "purr...", "ynwa!", "ngopi dulu", "elus lagi!"];

/**
 * Spacious, interactive Off-Duty Desk Stage featuring large custom-illustrated
 * 3D die-cut SVG cards for Music (Turntable), Liverpool FC, Cat mascot,
 * Espresso Brew, and Mechanical Keyboard.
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
      ? "Klik item di meja kerja untuk animasi & suara"
      : "Click any item on the desk to interact",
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
      setStatusNote(isId ? "Turntable dijeda" : "Turntable paused");
    } else {
      startLoFiLoop();
      setIsPlaying(true);
      setStatusNote("♪ 8-Bit: Linkin Park — In the End");
    }
  };

  const handleLiverpoolClick = () => {
    playLiverpoolChime();
    setLfcBurst(true);
    setStatusNote("YNWA • Liverpool FC Since Day 1");
    window.setTimeout(() => setLfcBurst(false), 700);
  };

  const handleCatClick = () => {
    playCatMeow();
    const next = catClickCount + 1;
    setCatClickCount(next);
    const lines = isId ? CAT_LINES_ID : CAT_LINES_EN;
    const line = lines[next % lines.length];
    setCatBubble(line);
    setStatusNote(isId ? `Neko: "${line}"` : `Neko: "${line}"`);
    window.setTimeout(() => setCatBubble(null), 1600);
  };

  const handleCoffeeClick = () => {
    playCoffeeClink();
    setCoffeePop(true);
    setStatusNote(isId ? "Bahan Bakar: Espresso 100%" : "Fuel: 100% Espresso");
    window.setTimeout(() => setCoffeePop(false), 600);
  };

  return (
    <div
      className="relative rounded-3xl border border-border/80 bg-card/65 p-5 sm:p-6 shadow-xs overflow-visible"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 9%, transparent) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/60 text-xs font-mono">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-foreground/70" />
          <span className="uppercase tracking-widest font-bold text-foreground/90">
            OFF_DUTY // DESK_STAGE
          </span>
        </div>

        <span className="px-2.5 py-1 rounded-lg bg-background/90 border border-border/70 text-foreground text-[11px] tabular-nums shadow-2xs">
          {statusNote}
        </span>
      </div>

      {/* Large Interactive 5-Tile Desk Showcase */}
      <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* 1. MUSIC: Full 3D Turntable Deck */}
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={isPlaying ? "Pause Lo-Fi Music" : "Play Lo-Fi Music"}
          className="group relative flex flex-col items-center justify-between min-h-[132px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_10px_20px_-6px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-md" aria-hidden="true">
              {/* Turntable Plinth */}
              <rect x="4" y="8" width="56" height="48" rx="8" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
              {/* Vinyl Record */}
              <g
                className={`origin-[29px_32px] ${
                  isPlaying ? "animate-[spin_3s_linear_infinite]" : "group-hover:rotate-12 transition-transform duration-300"
                }`}
              >
                <circle cx="29" cy="32" r="20" fill="#09090b" stroke="#3f3f46" strokeWidth="1.2" />
                <circle cx="29" cy="32" r="15" fill="none" stroke="#27272a" strokeWidth="1" />
                <circle cx="29" cy="32" r="10.5" fill="none" stroke="#27272a" strokeWidth="1" />
                <circle cx="29" cy="32" r="6.5" fill="#f59e0b" />
                <circle cx="29" cy="32" r="2" fill="#fafafa" />
              </g>
              {/* Tonearm */}
              <circle cx="52" cy="16" r="3.5" fill="#a1a1aa" />
              <path
                d={isPlaying ? "M52 16L45 35L41 39" : "M52 16L54 36L52 41"}
                stroke="#e4e4e7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>

          <div className="w-full flex items-center justify-between pt-2 border-t border-border/50">
            <span className="text-[11px] font-mono font-bold text-foreground">
              {isPlaying ? "8-BIT LP" : "LINKIN PARK"}
            </span>
            <div className="flex items-end gap-[2.5px] h-3.5">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={`w-[3px] rounded-full bg-amber-500 transition-all ${
                    isPlaying ? "animate-pulse" : "opacity-50"
                  }`}
                  style={{
                    height: isPlaying
                      ? `${[12, 7, 14, 9, 11][bar]}px`
                      : `${[4, 8, 5, 10, 6][bar]}px`,
                    animationDelay: `${bar * 100}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </button>

        {/* 2. LIVERPOOL FC: 3D Crest + Anfield Scarf */}
        <button
          type="button"
          onClick={handleLiverpoolClick}
          aria-label="Liverpool FC — You'll Never Walk Alone"
          className={`group relative flex flex-col items-center justify-between min-h-[132px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_10px_20px_-6px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer ${
            lfcBurst ? "scale-105 -rotate-1" : ""
          }`}
        >
          {lfcBurst && (
            <span className="pointer-events-none absolute inset-0" aria-hidden="true">
              <span className="absolute top-2 left-3 w-2 h-2 rounded-full bg-[#C8102E] animate-ping" />
              <span className="absolute top-3 right-4 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              <span className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-[#C8102E] animate-ping" />
            </span>
          )}

          <div className="relative flex items-center justify-center w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
              {/* Anfield Scarf Behind Shield */}
              <rect x="6" y="42" width="52" height="10" rx="3" fill="#C8102E" stroke="#fafafa" strokeWidth="1.4" />
              <rect x="13" y="42" width="5" height="10" fill="#fafafa" fillOpacity="0.9" />
              <rect x="46" y="42" width="5" height="10" fill="#fafafa" fillOpacity="0.9" />
              {/* Shield */}
              <path
                d="M32 6L50 13V28C50 39.5 41.8 48 32 52C22.2 48 14 39.5 14 28V13L32 6Z"
                fill="#C8102E"
                stroke="#fafafa"
                strokeWidth="2.2"
              />
              <path
                d="M32 10.5L46 15.8V27.6C46 36.8 39.6 43.6 32 47C24.4 43.6 18 36.8 18 27.6V15.8L32 10.5Z"
                fill="none"
                stroke="#F6EB61"
                strokeWidth="1.2"
              />
              {/* Liverbird Emblem */}
              <path
                d="M32 17C29 20 27.5 23.2 28.4 26.8C26.2 26.1 24.9 24.5 24.5 22.8C22.5 26 23 30.6 26.2 33.4C25 35.5 25.9 38.2 28.2 39.5H35.8C38.1 38.2 39 35.5 37.8 33.4C41 30.6 41.5 26 39.5 22.8C39.1 24.5 37.8 26.1 35.6 26.8C36.5 23.2 35 20 32 17Z"
                fill="#F6EB61"
              />
            </svg>
          </div>

          <div className="w-full flex items-center justify-between pt-2 border-t border-border/50">
            <span className="text-[11px] font-mono font-bold text-[#C8102E] dark:text-rose-400">
              LIVERPOOL
            </span>
            <span className="text-[10px] font-mono font-semibold text-muted-foreground">
              YNWA
            </span>
          </div>
        </button>

        {/* 3. NEKO CAT COMPANION: Full Sitting 3D Cat Mascot */}
        <button
          type="button"
          onClick={handleCatClick}
          aria-label="Pet Neko the Cat"
          className="group relative flex flex-col items-center justify-between min-h-[132px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_10px_20px_-6px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer"
        >
          {catBubble && (
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 rounded-full bg-foreground text-background text-[11px] font-mono font-bold whitespace-nowrap shadow-md animate-bounce">
              {catBubble}
            </span>
          )}

          <div className="relative flex items-center justify-center w-16 h-16">
            <svg
              viewBox="0 0 64 64"
              className={`w-16 h-16 drop-shadow-md transition-transform duration-200 ${
                catBubble ? "-rotate-6 scale-110" : "group-hover:rotate-3"
              }`}
              aria-hidden="true"
            >
              {/* Wagging Tail */}
              <path
                d="M44 48C53 47 56 38 51 33"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M44 48C53 47 56 38 51 33"
                fill="none"
                stroke="#18181b"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.4"
              />
              {/* Body */}
              <ellipse cx="30" cy="44" rx="14" ry="12" fill="#f59e0b" stroke="#18181b" strokeWidth="1.6" />
              {/* Collar & Bell */}
              <path d="M20 35Q30 39 40 35" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
              <circle cx="30" cy="38" r="2.4" fill="#fde047" stroke="#18181b" strokeWidth="1" />
              {/* Ears */}
              <path d="M16 21L18 9L26 16Z" fill="#f59e0b" stroke="#18181b" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M44 21L42 9L34 16Z" fill="#f59e0b" stroke="#18181b" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M18.5 19L19.8 12.5L24 16.5Z" fill="#fda4af" />
              <path d="M41.5 19L40.2 12.5L36 16.5Z" fill="#fda4af" />
              {/* Head */}
              <ellipse cx="30" cy="25" rx="14.5" ry="12" fill="#fbbf24" stroke="#18181b" strokeWidth="1.6" />
              {/* Eyes (happy arcs when petted!) */}
              {catBubble ? (
                <>
                  <path d="M21 24Q24 21 27 24" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <path d="M33 24Q36 21 39 24" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="24" cy="23.5" r="2.2" fill="#18181b" />
                  <circle cx="36" cy="23.5" r="2.2" fill="#18181b" />
                  <circle cx="24.7" cy="22.8" r="0.7" fill="#ffffff" />
                  <circle cx="36.7" cy="22.8" r="0.7" fill="#ffffff" />
                </>
              )}
              {/* Nose & Mouth */}
              <path d="M28.5 27.5L31.5 27.5L30 29.2Z" fill="#f43f5e" />
              <path d="M26.5 30.5Q30 33 30 29.5Q30 33 33.5 30.5" fill="none" stroke="#18181b" strokeWidth="1.4" strokeLinecap="round" />
              {/* Whiskers */}
              <path d="M11 24H18M12 28H18M42 24H49M42 28H48" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" />
              {/* Paws */}
              <ellipse cx="23" cy="54" rx="4" ry="2.5" fill="#fef3c7" stroke="#18181b" strokeWidth="1.3" />
              <ellipse cx="37" cy="54" rx="4" ry="2.5" fill="#fef3c7" stroke="#18181b" strokeWidth="1.3" />
            </svg>
          </div>

          <div className="w-full flex items-center justify-between pt-2 border-t border-border/50">
            <span className="text-[11px] font-mono font-bold text-foreground">
              NEKO
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">
              {catClickCount > 0 ? `×${catClickCount} petted` : "pet me"}
            </span>
          </div>
        </button>

        {/* 4. SUPPORTING ASSET: Espresso Mug & Coaster */}
        <button
          type="button"
          onClick={handleCoffeeClick}
          aria-label="Espresso Fuel"
          className={`group relative flex flex-col items-center justify-between min-h-[132px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_10px_20px_-6px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer ${
            coffeePop ? "scale-105" : ""
          }`}
        >
          <div className="relative flex items-center justify-center w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-md" aria-hidden="true">
              {/* Rising Steam */}
              <path
                d="M23 16C23 12 27 11 26 7M31 15C31 11 35 10 34 6M39 16C39 12 42 11 41 8"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeLinecap="round"
                className="group-hover:-translate-y-1 transition-transform duration-300"
              />
              {/* Coaster */}
              <ellipse cx="31" cy="52" rx="22" ry="5.5" fill="#52525b" stroke="#27272a" strokeWidth="1.4" />
              {/* Mug Body */}
              <path
                d="M17 24H45V39C45 45.6274 39.6274 51 33 51H29C22.3726 51 17 45.6274 17 39V24Z"
                fill="#fafafa"
                stroke="#18181b"
                strokeWidth="1.8"
              />
              {/* Coffee Surface */}
              <ellipse cx="31" cy="24" rx="14" ry="4" fill="#78350f" stroke="#18181b" strokeWidth="1.6" />
              {/* Crema Swirl */}
              <ellipse cx="31" cy="24" rx="7" ry="1.8" fill="#d97706" fillOpacity="0.65" />
              {/* Handle */}
              <path
                d="M45 28H49.5C52.5376 28 55 30.4624 55 33.5C55 36.5376 52.5376 39 49.5 39H45"
                fill="none"
                stroke="#18181b"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="w-full flex items-center justify-between pt-2 border-t border-border/50">
            <span className="text-[11px] font-mono font-bold text-foreground">
              ESPRESSO
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">
              100%
            </span>
          </div>
        </button>

        {/* 5. SUPPORTING ASSET: Tactile Mechanical Keyboard Deck */}
        <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex flex-col items-center justify-between min-h-[132px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_10px_20px_-6px_rgba(0,0,0,0.18)]">
          <div className="w-full flex-1 flex items-center justify-center">
            <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-700/80 shadow-inner flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playMicroTick();
                  onOpenCommand();
                }}
                title={isId ? "Buka Command Palette (⌘K)" : "Open Command Palette (⌘K)"}
                className="px-3 py-2 rounded-lg bg-gradient-to-b from-zinc-100 to-zinc-300 text-zinc-950 text-xs font-mono font-bold shadow-[0_3px_0_0_#71717a] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#71717a] transition-all cursor-pointer"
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
                className="px-3 py-2 rounded-lg bg-gradient-to-b from-zinc-700 to-zinc-800 text-emerald-400 text-xs font-mono font-bold shadow-[0_3px_0_0_#27272a] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#27272a] transition-all cursor-pointer"
              >
                &gt;_
              </button>
            </div>
          </div>

          <div className="w-full flex items-center justify-between pt-2 border-t border-border/50">
            <span className="text-[11px] font-mono font-bold text-foreground">
              KEYCAPS
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">
              65% mech
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
