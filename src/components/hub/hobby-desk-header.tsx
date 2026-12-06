"use client";

import React, { useEffect, useState } from "react";
import {
  getMusicPlaying,
  playCatMeow,
  playCoffeeClink,
  playLiverpoolChime,
  playMicroTick,
  stopLoFiLoop,
  subscribeMusicState,
  toggleMusicLoop,
} from "@/lib/sound";
import { PixelHorizonCanvas } from "./pixel-horizon-canvas";

interface HobbyDeskHeaderProps {
  isId: boolean;
  isSimpleMode?: boolean;
  onToggleSimpleMode?: () => void;
  onOpenCommand: () => void;
  onJumpTelemetry: () => void;
}

const CAT_LINES_EN = ["meow ~", "purr...", "ynwa!", "nap time", "feed me?"];
const CAT_LINES_ID = ["meong ~", "purr...", "ynwa!", "ngopi dulu", "elus lagi!"];

/**
 * Handcrafted Interactive Off-Duty Desk Stage featuring multi-layered shaded
 * 3D vector illustrations for Turntable (Linkin Park 8-Bit), Liverpool FC,
 * Ginger Tabby Neko, Ceramic Espresso Cup, and Sculpted 65% Mech Keycaps.
 */
export function HobbyDeskHeader({
  isId,
  isSimpleMode = true,
  onToggleSimpleMode,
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
      ? "Klik koleksi meja untuk animasi & suara"
      : "Click any desk collectible to interact",
  );

  useEffect(() => {
    setIsPlaying(getMusicPlaying());
    const unsub = subscribeMusicState((playing) => {
      setIsPlaying(playing);
      setStatusNote(
        playing
          ? "♪ 8-Bit: Linkin Park — In The End"
          : isId
            ? "Turntable dijeda"
            : "Turntable paused",
      );
    });
    return () => {
      unsub();
      stopLoFiLoop();
    };
  }, [isId]);

  const handleToggleMusic = () => {
    playMicroTick();
    toggleMusicLoop();
  };

  const handleLiverpoolClick = () => {
    playLiverpoolChime();
    setLfcBurst(true);
    setStatusNote("YNWA • Liverpool FC — Anfield Faithful");
    window.setTimeout(() => setLfcBurst(false), 700);
  };

  const handleCatClick = () => {
    playCatMeow();
    const next = catClickCount + 1;
    setCatClickCount(next);
    const lines = isId ? CAT_LINES_ID : CAT_LINES_EN;
    const line = lines[next % lines.length];
    setCatBubble(line);
    setStatusNote(`Neko: "${line}"`);
    window.setTimeout(() => setCatBubble(null), 1600);
  };

  const handleCoffeeClick = () => {
    playCoffeeClink();
    setCoffeePop(true);
    setStatusNote(isId ? "Bahan Bakar: Double Espresso" : "Fuel: Double Espresso");
    window.setTimeout(() => setCoffeePop(false), 600);
  };

  return (
    <div
      className="relative rounded-3xl border border-border/85 bg-gradient-to-b from-card/90 to-muted/35 p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] overflow-visible"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 9%, transparent) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Unobstructed Pixel Sky Window (Dark = Moonlit Stars, Light = Sunny Sky) */}
      <PixelHorizonCanvas variant="sky" className="mb-3" />

      {/* Compact Status Bar Below Sky */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60 text-xs font-mono">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span
            className={`w-2 h-2 rounded-full ${
              isPlaying ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
            }`}
          />
          <span className="uppercase tracking-widest font-bold text-foreground/90">
            OFF_DUTY // DESK_STAGE
          </span>
        </div>

        <span className="px-2.5 py-0.5 rounded-lg bg-background/95 border border-border/75 text-foreground text-[11px] font-mono tabular-nums shadow-2xs truncate max-w-[220px] sm:max-w-none">
          {statusNote}
        </span>
      </div>

      {/* 5 Handcrafted Shaded Vector Collectibles */}
      <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* 1. MUSIC: Shaded Walnut & Brushed-Metal Turntable Deck */}
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={isPlaying ? "Pause Linkin Park 8-Bit" : "Play Linkin Park 8-Bit"}
          className="group relative flex flex-col items-center justify-between min-h-[138px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_12px_24px_-8px_rgba(0,0,0,0.2)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-18 h-18">
            <svg viewBox="0 0 72 72" className="w-18 h-18 drop-shadow-md" aria-hidden="true">
              <defs>
                <linearGradient id="plinthGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3f3f46" />
                  <stop offset="50%" stopColor="#27272a" />
                  <stop offset="100%" stopColor="#09090b" />
                </linearGradient>
                <linearGradient id="vinylSheen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#18181b" />
                  <stop offset="46%" stopColor="#3f3f46" />
                  <stop offset="54%" stopColor="#09090b" />
                  <stop offset="100%" stopColor="#18181b" />
                </linearGradient>
              </defs>

              {/* Walnut Base Bevel */}
              <rect x="5" y="13" width="62" height="49" rx="10" fill="#78350f" />
              {/* Anodized Top Plinth */}
              <rect x="5" y="9" width="62" height="49" rx="10" fill="url(#plinthGrad)" stroke="#52525b" strokeWidth="1.2" />

              {/* Power LED & Pitch Slider */}
              <circle cx="12" cy="51" r="2" fill={isPlaying ? "#10b981" : "#71717a"} />
              <rect x="58" y="40" width="3" height="12" rx="1.5" fill="#18181b" />
              <rect x="57" y="44" width="5" height="2.5" rx="1" fill="#d4d4d8" />

              {/* Grooved Vinyl Platter */}
              <g
                className={`origin-[32px_33px] ${
                  isPlaying
                    ? "animate-[spin_2.8s_linear_infinite]"
                    : "group-hover:rotate-12 transition-transform duration-300"
                }`}
              >
                <circle cx="32" cy="33" r="21" fill="url(#vinylSheen)" stroke="#52525b" strokeWidth="1" />
                <circle cx="32" cy="33" r="17" fill="none" stroke="#27272a" strokeWidth="0.9" />
                <circle cx="32" cy="33" r="13" fill="none" stroke="#27272a" strokeWidth="0.9" />
                {/* Specular Light Cone */}
                <path d="M32 33L18 17A21 21 0 0 1 25 13Z" fill="#ffffff" fillOpacity="0.12" />
                {/* LP Center Label */}
                <circle cx="32" cy="33" r="7" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
                <circle cx="32" cy="33" r="2" fill="#fafafa" />
              </g>

              {/* Counterweighted S-Tonearm */}
              <circle cx="57" cy="18" r="4.2" fill="#d4d4d8" stroke="#52525b" strokeWidth="1" />
              <path
                d={isPlaying ? "M57 18Q54 31 44 39" : "M57 18Q59 31 56 43"}
                stroke="#f4f4f5"
                strokeWidth="2.2"
                strokeLinecap="round"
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
                      ? `${[13, 7, 14, 9, 12][bar]}px`
                      : `${[4, 8, 5, 10, 6][bar]}px`,
                    animationDelay: `${bar * 100}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </button>

        {/* 2. LIVERPOOL FC: Shaded Metallic Crest + Anfield Scarf */}
        <button
          type="button"
          onClick={handleLiverpoolClick}
          aria-label="Liverpool FC — You'll Never Walk Alone"
          className={`group relative flex flex-col items-center justify-between min-h-[138px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_12px_24px_-8px_rgba(0,0,0,0.2)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer ${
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

          <div className="relative flex items-center justify-center w-18 h-18">
            <svg viewBox="0 0 72 72" className="w-18 h-18 drop-shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
              <defs>
                <linearGradient id="lfcShield" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ef233c" />
                  <stop offset="55%" stopColor="#C8102E" />
                  <stop offset="100%" stopColor="#780000" />
                </linearGradient>
                <linearGradient id="lfcGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="100%" stopColor="#eab308" />
                </linearGradient>
              </defs>

              {/* Striped Anfield Knit Scarf + Fringes */}
              <rect x="6" y="46" width="60" height="11" rx="3.5" fill="#C8102E" stroke="#fafafa" strokeWidth="1.3" />
              <rect x="13" y="46" width="5" height="11" fill="#fafafa" />
              <rect x="21" y="46" width="2.5" height="11" fill="#facc15" />
              <rect x="48.5" y="46" width="2.5" height="11" fill="#facc15" />
              <rect x="54" y="46" width="5" height="11" fill="#fafafa" />

              {/* Shankly Top Scroll Banner */}
              <path d="M18 11Q36 6 54 11L52 16Q36 12 20 16Z" fill="#0f766e" stroke="#fef08a" strokeWidth="1" />

              {/* Main 3D Crest Shield */}
              <path
                d="M36 11L55 18V33C55 45.5 46.2 54.5 36 59C25.8 54.5 17 45.5 17 33V18L36 11Z"
                fill="url(#lfcShield)"
                stroke="#fafafa"
                strokeWidth="2"
              />
              {/* Gloss Left Half */}
              <path
                d="M36 11V59C25.8 54.5 17 45.5 17 33V18L36 11Z"
                fill="#ffffff"
                fillOpacity="0.08"
              />
              <path
                d="M36 15.5L51 21V32.6C51 42.6 43.9 50 36 53.8C28.1 50 21 42.6 21 32.6V21L36 15.5Z"
                fill="none"
                stroke="url(#lfcGold)"
                strokeWidth="1.3"
              />

              {/* Sculpted Golden Liverbird + Eternal Twin Flames */}
              <circle cx="24.5" cy="29" r="2" fill="url(#lfcGold)" />
              <circle cx="47.5" cy="29" r="2" fill="url(#lfcGold)" />
              <path
                d="M36 20C32.5 23.5 30.8 27 31.8 31C29.3 30.2 27.9 28.4 27.4 26.5C25.2 30 25.8 35.2 29.5 38.4C28.2 40.8 29.2 43.8 31.8 45.2H40.2C42.8 43.8 43.8 40.8 42.5 38.4C46.2 35.2 46.8 30 44.6 26.5C44.1 28.4 42.7 30.2 40.2 31C41.2 27 39.5 23.5 36 20Z"
                fill="url(#lfcGold)"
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

        {/* 3. NEKO CAT COMPANION: Shaded Ginger Tabby Cat */}
        <button
          type="button"
          onClick={handleCatClick}
          aria-label="Pet Neko the Cat"
          className="group relative flex flex-col items-center justify-between min-h-[138px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_12px_24px_-8px_rgba(0,0,0,0.2)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer"
        >
          {catBubble && (
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 rounded-full bg-foreground text-background text-[11px] font-mono font-bold whitespace-nowrap shadow-md animate-bounce">
              {catBubble}
            </span>
          )}

          <div className="relative flex items-center justify-center w-18 h-18">
            <svg
              viewBox="0 0 72 72"
              className={`w-18 h-18 drop-shadow-md transition-transform duration-200 ${
                catBubble ? "-rotate-6 scale-110" : "group-hover:rotate-3"
              }`}
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="catHeadGrad" cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#fde047" />
                  <stop offset="60%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#d97706" />
                </radialGradient>
                <linearGradient id="catBodyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>

              {/* Soft Ground Shadow */}
              <ellipse cx="35" cy="61" rx="18" ry="3.5" fill="currentColor" fillOpacity="0.1" />

              {/* Wagging Ginger Tail */}
              <path
                d={catBubble ? "M49 52C60 48 63 36 56 30" : "M49 52C58 51 62 42 57 36"}
                fill="none"
                stroke="#d97706"
                strokeWidth="5.5"
                strokeLinecap="round"
              />

              {/* Torso & Cream Chest Patch */}
              <ellipse cx="34" cy="48" rx="15" ry="13" fill="url(#catBodyGrad)" stroke="#18181b" strokeWidth="1.5" />
              <ellipse cx="34" cy="49" rx="8" ry="8.5" fill="#fef3c7" />

              {/* Red Collar & Golden Bell */}
              <path d="M23 39Q34 43.5 45 39" fill="none" stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="34" cy="42.5" r="2.8" fill="#fde047" stroke="#18181b" strokeWidth="1" />
              <circle cx="34" cy="43" r="0.7" fill="#78350f" />

              {/* Ears */}
              <path d="M18 23L20 10L29 18Z" fill="#f59e0b" stroke="#18181b" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M50 23L48 10L39 18Z" fill="#f59e0b" stroke="#18181b" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M21 21L22.2 13.8L27 18.2Z" fill="#fda4af" />
              <path d="M47 21L45.8 13.8L41 18.2Z" fill="#fda4af" />

              {/* Head + Forehead Tabby Stripes */}
              <ellipse cx="34" cy="27.5" rx="16" ry="13" fill="url(#catHeadGrad)" stroke="#18181b" strokeWidth="1.5" />
              <path d="M31 16.5V20.5M34 15.8V21M37 16.5V20.5" stroke="#b45309" strokeWidth="1.6" strokeLinecap="round" />

              {/* Rosy Cheek Blushes */}
              <ellipse cx="22.5" cy="30" rx="2.6" ry="1.4" fill="#fb7185" fillOpacity="0.55" />
              <ellipse cx="45.5" cy="30" rx="2.6" ry="1.4" fill="#fb7185" fillOpacity="0.55" />

              {/* Eyes */}
              {catBubble ? (
                <>
                  <path d="M24 27Q27.5 23.5 31 27" fill="none" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M37 27Q40.5 23.5 44 27" fill="none" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="27.5" cy="26.5" r="2.5" fill="#18181b" />
                  <circle cx="40.5" cy="26.5" r="2.5" fill="#18181b" />
                  <circle cx="28.3" cy="25.6" r="0.85" fill="#ffffff" />
                  <circle cx="41.3" cy="25.6" r="0.85" fill="#ffffff" />
                </>
              )}

              {/* Pink Nose & Smile */}
              <path d="M32.3 30L35.7 30L34 31.8Z" fill="#f43f5e" />
              <path d="M30 33.2Q34 36 34 32Q34 36 38 33.2" fill="none" stroke="#18181b" strokeWidth="1.4" strokeLinecap="round" />

              {/* Whiskers */}
              <path d="M12 27H20M13 31H20M48 27H56M48 31H55" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" />

              {/* Front Paws */}
              <ellipse cx="26.5" cy="59" rx="4.5" ry="2.8" fill="#fef3c7" stroke="#18181b" strokeWidth="1.3" />
              <ellipse cx="41.5" cy="59" rx="4.5" ry="2.8" fill="#fef3c7" stroke="#18181b" strokeWidth="1.3" />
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

        {/* 4. SUPPORTING ASSET: Glossy Ceramic Espresso Cup & Saucer */}
        <button
          type="button"
          onClick={handleCoffeeClick}
          aria-label="Espresso Fuel"
          className={`group relative flex flex-col items-center justify-between min-h-[138px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_12px_24px_-8px_rgba(0,0,0,0.2)] hover:-translate-y-1.5 active:translate-y-0 transition-all cursor-pointer ${
            coffeePop ? "scale-105" : ""
          }`}
        >
          <div className="relative flex items-center justify-center w-18 h-18">
            <svg viewBox="0 0 72 72" className="w-18 h-18 drop-shadow-md" aria-hidden="true">
              <defs>
                <linearGradient id="ceramicGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="65%" stopColor="#f4f4f5" />
                  <stop offset="100%" stopColor="#d4d4d8" />
                </linearGradient>
              </defs>

              {/* Steam Wisps */}
              <path
                d="M26 19C25 14 29 12 28 7M35 18C34 13 38 11 37 6M44 19C43 14 47 13 46 8"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeLinecap="round"
                className="group-hover:-translate-y-1.5 transition-transform duration-300"
              />

              {/* Saucer with Yellow Café Rim */}
              <ellipse cx="35" cy="57" rx="25" ry="6.5" fill="#fafafa" stroke="#18181b" strokeWidth="1.5" />
              <ellipse cx="35" cy="56.5" rx="21" ry="4.5" fill="none" stroke="#f59e0b" strokeWidth="1.2" />

              {/* Handle */}
              <path
                d="M50 32H55C58.3 32 61 34.7 61 38C61 41.3 58.3 44 55 44H49"
                fill="none"
                stroke="#18181b"
                strokeWidth="2.4"
              />

              {/* Shaded Ceramic Cup */}
              <path
                d="M19 27H51V43C51 50.2 45.2 56 38 56H32C24.8 56 19 50.2 19 43V27Z"
                fill="url(#ceramicGrad)"
                stroke="#18181b"
                strokeWidth="1.6"
              />

              {/* Rich Espresso Crema */}
              <ellipse cx="35" cy="27" rx="16" ry="4.5" fill="#451a03" stroke="#18181b" strokeWidth="1.5" />
              <ellipse cx="35" cy="27" rx="10" ry="2.4" fill="#d97706" fillOpacity="0.7" />
              {/* Latte Art Heart Dot */}
              <circle cx="35" cy="27" r="1.8" fill="#fef3c7" fillOpacity="0.85" />
            </svg>
          </div>

          <div className="w-full flex items-center justify-between gap-1 pt-2 border-t border-border/50">
            <span className="text-[10.5px] font-mono font-bold text-foreground">
              ESPRESSO
            </span>
            <span className="text-[9.5px] font-mono text-muted-foreground shrink-0">
              2×
            </span>
          </div>
        </button>

        {/* 5. SUPPORTING ASSET: Sculpted 2x2 Aluminum CNC Macro-Pad */}
        <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex flex-col items-center justify-between min-h-[138px] p-3.5 rounded-2xl bg-background border border-border/85 shadow-[0_4px_0_0_var(--border),0_12px_24px_-8px_rgba(0,0,0,0.2)]">
          <div className="w-full flex-1 flex items-center justify-center">
            <div className="w-[104px] p-2 rounded-2xl bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700/90 shadow-[0_5px_0_0_#18181b,0_10px_18px_-4px_rgba(0,0,0,0.35)] grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playMicroTick();
                  onOpenCommand();
                }}
                title={isId ? "Buka Command Palette (⌘K)" : "Open Command Palette (⌘K)"}
                className="h-7 w-full flex items-center justify-center rounded-lg bg-gradient-to-b from-zinc-50 via-zinc-100 to-zinc-300 text-zinc-950 text-[10px] font-mono font-black shadow-[0_3px_0_0_#71717a,inset_0_1px_0_#ffffff] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#71717a] transition-all cursor-pointer"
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
                className="h-7 w-full flex items-center justify-center rounded-lg bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] text-white text-[10px] font-mono font-black shadow-[0_3px_0_0_#1e3a8a,inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#1e3a8a] transition-all cursor-pointer"
              >
                &gt;_
              </button>
              <button
                type="button"
                onClick={handleToggleMusic}
                title={isPlaying ? "Pause 8-Bit Linkin Park" : "Play 8-Bit Linkin Park"}
                className={`h-7 w-full flex items-center justify-center rounded-lg text-[9.5px] font-mono font-black transition-all cursor-pointer ${
                  isPlaying
                    ? "bg-gradient-to-b from-amber-300 to-amber-500 text-zinc-950 shadow-[0_3px_0_0_#b45309,inset_0_1px_0_rgba(255,255,255,0.5)]"
                    : "bg-gradient-to-b from-zinc-700 to-zinc-800 text-amber-300 shadow-[0_3px_0_0_#27272a,inset_0_1px_0_rgba(255,255,255,0.15)]"
                } hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none`}
              >
                ♪ LP
              </button>
              <button
                type="button"
                onClick={() => {
                  playMicroTick();
                  onToggleSimpleMode?.();
                }}
                title={isId ? "Mode Awam ↔ Tech" : "Plain ↔ Tech Mode"}
                className="h-7 w-full flex items-center justify-center rounded-lg bg-gradient-to-b from-zinc-700 to-zinc-900 text-zinc-100 text-[9.5px] font-mono font-black shadow-[0_3px_0_0_#18181b,inset_0_1px_0_rgba(255,255,255,0.18)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#18181b] transition-all cursor-pointer"
              >
                {isSimpleMode ? "Aa" : "{}"}
              </button>
            </div>
          </div>

          <div className="w-full flex items-center justify-between gap-1.5 pt-2 border-t border-border/50">
            <span className="text-[10.5px] font-mono font-bold text-foreground">
              MACROPAD
            </span>
            <span className="text-[9.5px] font-mono text-muted-foreground shrink-0">
              2×2
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
