"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  getMusicPlaying,
  playLiverpoolChime,
  playMicroTick,
  subscribeMusicState,
  toggleMusicLoop,
} from "@/lib/sound";

interface StudioRailsProps {
  isId: boolean;
}

/**
 * Handcrafted Studio Cutting-Mat & Tactile Side-Gutter Collectibles:
 * 1. Architectural dual-scale blueprint grid (above BackgroundController)
 * 2. Left Gutter: Masking-taped Polaroid Photo + 3D Isometric Compute Blade SVG
 * 3. Right Gutter: Perforated Anfield Matchday Ticket + Interactive Spinning Vinyl Sleeve
 */
export function StudioRails({ isId }: StudioRailsProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ticketStamped, setTicketStamped] = useState(false);
  const [polaroidPopped, setPolaroidPopped] = useState(false);
  const [nodePing, setNodePing] = useState(false);

  const { scrollYProgress } = useScroll();
  const railBeamY = useTransform(scrollYProgress, [0, 1], ["0vh", "84vh"]);

  useEffect(() => {
    setIsPlaying(getMusicPlaying());
    return subscribeMusicState(setIsPlaying);
  }, []);

  const handleTicketClick = () => {
    playLiverpoolChime();
    setTicketStamped((prev) => !prev);
  };

  const handlePolaroidClick = () => {
    playMicroTick();
    setPolaroidPopped(true);
    window.setTimeout(() => setPolaroidPopped(false), 500);
  };

  const handleNodeClick = () => {
    playMicroTick();
    setNodePing(true);
    window.setTimeout(() => setNodePing(false), 750);
  };

  const handleSleeveClick = () => {
    playMicroTick();
    toggleMusicLoop();
  };

  return (
    <>
      {/* 0. Top-to-Bottom Scroll-Synced Guide Rail Light Beams (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1140px] z-20"
      >
        <motion.div
          style={{ y: railBeamY }}
          className="absolute top-0 -left-[1px] w-[2px] h-24 bg-gradient-to-b from-transparent via-foreground/70 to-transparent"
        />
        <motion.div
          style={{ y: railBeamY }}
          className="absolute top-0 -right-[1px] w-[2px] h-24 bg-gradient-to-b from-transparent via-foreground/70 to-transparent"
        />
      </div>

      {/* 0b. Subtle Top-to-Bottom Drifting Pixel Motes (passes over all sections, pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {[
          { left: "8%", dur: 14, delay: 0, size: 2 },
          { left: "18%", dur: 19, delay: 2, size: 2 },
          { left: "29%", dur: 16, delay: 5, size: 3 },
          { left: "42%", dur: 22, delay: 1, size: 2 },
          { left: "58%", dur: 17, delay: 4, size: 2 },
          { left: "71%", dur: 20, delay: 3, size: 3 },
          { left: "84%", dur: 15, delay: 6, size: 2 },
          { left: "93%", dur: 18, delay: 2.5, size: 2 },
        ].map((mote, i) => (
          <motion.span
            key={i}
            initial={{ y: "-5vh", opacity: 0 }}
            animate={{
              y: "105vh",
              opacity: [0, 0.35, 0.35, 0],
            }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: mote.left,
              width: mote.size,
              height: mote.size,
            }}
            className="absolute top-0 bg-foreground/45 dark:bg-zinc-200/45"
          />
        ))}
      </div>

      {/* 1. Architectural Cutting-Mat Grid in Left & Right Outer Gutters (z-0, above -z-10 canvas) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-75 dark:opacity-55"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in srgb, var(--foreground) 7%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 7%, transparent) 1px, transparent 1px),
            radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 14%, transparent) 1px, transparent 0)
          `,
          backgroundSize: "64px 64px, 64px 64px, 16px 16px",
          maskImage:
            "linear-gradient(to right, black 0%, black 15%, transparent 27%, transparent 73%, black 85%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 15%, transparent 27%, transparent 73%, black 85%, black 100%)",
        }}
      />

      {/* Precision Vertical Ruler Ticks on Far Edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex fixed left-2 top-20 bottom-20 flex-col justify-between text-[9px] font-mono text-muted-foreground/45 select-none z-10"
      >
        {["000", "100", "200", "300", "400", "500"].map((mm) => (
          <div key={mm} className="flex items-center gap-1">
            <span className="w-2.5 h-px bg-border" />
            <span>{mm}</span>
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex fixed right-2 top-20 bottom-20 flex-col justify-between items-end text-[9px] font-mono text-muted-foreground/45 select-none z-10"
      >
        {["000", "100", "200", "300", "400", "500"].map((mm) => (
          <div key={mm} className="flex items-center gap-1">
            <span>{mm}</span>
            <span className="w-2.5 h-px bg-border" />
          </div>
        ))}
      </div>

      {/* =================================================================== */}
      {/* LEFT OUTER GUTTER COLLECTIBLES (min-1380px wide screens)            */}
      {/* =================================================================== */}
      <div
        style={{
          left: "max(18px, calc((100vw - 1140px) / 2 - 196px))",
        }}
        className="hidden min-[1540px]:flex fixed top-24 bottom-24 w-44 flex-col justify-between items-center z-20 pointer-events-none select-none"
      >
        {/* Collectible 1: Masking-Taped Instant Polaroid ("Juara 1 Bootcamp") */}
        <button
          type="button"
          onClick={handlePolaroidClick}
          title={isId ? "Juara 1 IT Bootcamp 2026" : "1st Place IT Bootcamp 2026"}
          className={`pointer-events-auto group relative w-40 bg-[#faf8f5] dark:bg-zinc-900 p-2 pb-3 rounded-sm border border-zinc-300/90 dark:border-zinc-700/90 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.22)] -rotate-3 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
            polaroidPopped ? "scale-105 rotate-1" : ""
          }`}
        >
          {/* Translucent Masking Tape Strip */}
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 bg-amber-200/75 dark:bg-amber-400/30 border border-amber-300/60 dark:border-amber-300/20 -rotate-2 shadow-2xs"
          />

          <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[2px] bg-zinc-200 dark:bg-zinc-800 border border-black/10">
            <Image
              src="/img/saya/trophy-juara.jpg"
              alt="1st Place IT Bootcamp 2026"
              fill
              sizes="160px"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-amber-400 text-zinc-950 text-[8.5px] font-mono font-black tracking-tight shadow-xs">
              #1 WINNER
            </span>
          </div>

          <div className="pt-2 text-left leading-tight">
            <span className="block text-[10px] font-mono font-bold text-zinc-800 dark:text-zinc-100">
              IT Bootcamp &apos;26
            </span>
            <span className="block text-[9px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
              {isId ? "Lead 11 Engineer" : "Led 11 Engineers"}
            </span>
          </div>
        </button>

        {/* Collectible 2: 3D Isometric Rust/ML Compute Blade Schematic */}
        <button
          type="button"
          onClick={handleNodeClick}
          title={isId ? "Klik untuk ping node telemetri" : "Click to ping compute blade"}
          className="pointer-events-auto group relative w-42 p-3 rounded-2xl bg-card/90 border border-border/85 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.2)] rotate-2 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left"
        >
          <div className="flex items-center justify-between text-[9px] font-mono text-muted-foreground pb-1">
            <span className="font-bold text-foreground">NODE // SG-01</span>
            <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
              <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 ${nodePing ? "animate-ping" : ""}`} />
              3µs
            </span>
          </div>

          {/* Custom Multi-Layer Isometric Hardware Blade SVG */}
          <svg viewBox="0 0 160 104" className="w-full h-22 drop-shadow-sm" aria-hidden="true">
            <defs>
              <linearGradient id="isoTop" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3f3f46" />
                <stop offset="100%" stopColor="#18181b" />
              </linearGradient>
              <linearGradient id="isoSideL" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#27272a" />
                <stop offset="100%" stopColor="#09090b" />
              </linearGradient>
              <linearGradient id="isoCore" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>

            {/* Bottom Shadow */}
            <polygon points="80,96 18,66 80,38 142,66" fill="currentColor" fillOpacity="0.08" />

            {/* Lower Server Slab */}
            <polygon points="80,78 22,50 80,22 138,50" fill="url(#isoTop)" stroke="#52525b" strokeWidth="1" />
            <polygon points="22,50 80,78 80,90 22,62" fill="url(#isoSideL)" stroke="#3f3f46" strokeWidth="0.8" />
            <polygon points="138,50 80,78 80,90 138,62" fill="#09090b" stroke="#3f3f46" strokeWidth="0.8" />

            {/* Gold Circuit Traces on Slab */}
            <polyline points="48,46 68,56 96,42" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeOpacity="0.8" />
            <polyline points="56,56 80,68 112,52" fill="none" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.85" />

            {/* Raised Isometric AI Tensor Die in Center */}
            <g className={`transition-transform duration-300 ${nodePing ? "-translate-y-1.5" : "group-hover:-translate-y-1"}`}>
              <polygon points="80,54 56,42 80,30 104,42" fill="url(#isoCore)" stroke="#a7f3d0" strokeWidth="1" />
              <polygon points="56,42 80,54 80,61 56,49" fill="#047857" />
              <polygon points="104,42 80,54 80,61 104,49" fill="#065f46" />
            </g>

            {/* Front Bezel Status LEDs */}
            <circle cx="36" cy="63" r="2" fill="#10b981" />
            <circle cx="44" cy="67" r="2" fill="#10b981" />
            <circle cx="52" cy="71" r="2" fill="#f59e0b" />
          </svg>

          <div className="flex items-center justify-between text-[9px] font-mono text-muted-foreground pt-1 border-t border-border/60">
            <span>Rust + LightGBM</span>
            <span className="text-foreground font-semibold">SINTA 3</span>
          </div>
        </button>
      </div>

      {/* =================================================================== */}
      {/* RIGHT OUTER GUTTER COLLECTIBLES (min-1380px wide screens)           */}
      {/* =================================================================== */}
      <div
        style={{
          right: "max(18px, calc((100vw - 1140px) / 2 - 196px))",
        }}
        className="hidden min-[1540px]:flex fixed top-24 bottom-24 w-44 flex-col justify-between items-center z-20 pointer-events-none select-none"
      >
        {/* Collectible 3: Die-Cut Perforated Anfield Matchday Ticket Stub */}
        <button
          type="button"
          onClick={handleTicketClick}
          title="Anfield Matchday Pass — Click to stamp YNWA!"
          className="pointer-events-auto group relative w-42 rounded-xl overflow-hidden bg-gradient-to-br from-[#C8102E] via-[#a50d26] to-[#7a091c] text-white p-3 shadow-[0_12px_28px_-8px_rgba(200,16,46,0.45)] border border-white/25 rotate-3 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left"
        >
          {/* Ticket Side Punch Notches */}
          <span aria-hidden="true" className="absolute top-1/2 -left-2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-white/20" />
          <span aria-hidden="true" className="absolute top-1/2 -right-2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-white/20" />

          {/* Header */}
          <div className="flex items-center justify-between text-[9px] font-mono tracking-widest uppercase text-amber-200/90">
            <span>ANFIELD ROAD</span>
            <span className="font-bold">LFC</span>
          </div>

          <div className="my-1.5 flex items-center gap-2">
            {/* Mini Golden Crest */}
            <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
              <path
                d="M14 2L24 6V13.5C24 19.5 19.6 24 14 26C8.4 24 4 19.5 4 13.5V6L14 2Z"
                fill="#7a091c"
                stroke="#F6EB61"
                strokeWidth="1.4"
              />
              <path
                d="M14 7.5C12.5 9.2 11.8 10.8 12.2 12.6C11 12.2 10.3 11.4 10.1 10.5C9 12.2 9.3 14.6 11 16C10.4 17 10.8 18.4 12 19H16C17.2 18.4 17.6 17 17 16C18.7 14.6 19 12.2 17.9 10.5C17.7 11.4 17 12.2 15.8 12.6C16.2 10.8 15.5 9.2 14 7.5Z"
                fill="#F6EB61"
              />
            </svg>
            <div className="leading-tight">
              <span className="block text-xs font-extrabold tracking-tight text-white">
                THE KOP END
              </span>
              <span className="block text-[9px] font-mono text-amber-200">
                GATE 08 • ROW 19
              </span>
            </div>
          </div>

          {/* Perforated Tear Line */}
          <div className="my-2 border-t border-dashed border-white/35" />

          {/* Barcode + YNWA Stamp */}
          <div className="flex items-center justify-between">
            <svg viewBox="0 0 72 16" className="w-16 h-3.5 opacity-85" aria-hidden="true">
              {[2, 6, 9, 14, 17, 22, 26, 29, 34, 39, 42, 47, 51, 55, 60, 64, 68].map((x, idx) => (
                <rect
                  key={x}
                  x={x}
                  y="1"
                  width={idx % 3 === 0 ? "2.5" : "1.2"}
                  height="14"
                  fill="#ffffff"
                />
              ))}
            </svg>
            <span
              className={`px-1.5 py-0.5 rounded text-[8.5px] font-mono font-black tracking-wider transition-transform ${
                ticketStamped
                  ? "bg-amber-300 text-zinc-950 scale-110 -rotate-6"
                  : "bg-white/15 text-amber-200"
              }`}
            >
              {ticketStamped ? "★ YNWA" : "ADMIT 1"}
            </span>
          </div>
        </button>

        {/* Collectible 4: Collector 8-Bit Vinyl Sleeve + Protruding Spinning Record */}
        <button
          type="button"
          onClick={handleSleeveClick}
          title={isPlaying ? "Pause Linkin Park 8-Bit" : "Play Linkin Park — In The End (8-Bit)"}
          className="pointer-events-auto group relative w-42 flex items-center cursor-pointer -rotate-2 hover:rotate-0 transition-transform duration-300"
        >
          {/* Protruding Grooved Vinyl Disc on Right */}
          <div
            className={`absolute right-0 w-28 h-28 rounded-full bg-zinc-950 border border-zinc-700 shadow-lg flex items-center justify-center transition-transform duration-500 ${
              isPlaying
                ? "translate-x-5 animate-[spin_3s_linear_infinite]"
                : "translate-x-2 group-hover:translate-x-4"
            }`}
          >
            <div className="w-22 h-22 rounded-full border border-zinc-800 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-950" />
                </div>
              </div>
            </div>
          </div>

          {/* Illustrated Collector Record Jacket */}
          <div className="relative z-10 w-32 h-32 rounded-lg bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-700/90 p-2.5 flex flex-col justify-between text-left shadow-[0_12px_24px_-6px_rgba(0,0,0,0.45)] overflow-hidden">
            {/* Geometric Pixel-Art Corner Graphic */}
            <svg
              viewBox="0 0 64 64"
              className="absolute -right-3 -bottom-3 w-20 h-20 opacity-25 pointer-events-none"
              aria-hidden="true"
            >
              <rect x="24" y="8" width="8" height="8" fill="#f59e0b" />
              <rect x="32" y="16" width="8" height="8" fill="#ef4444" />
              <rect x="16" y="24" width="16" height="8" fill="#f59e0b" />
              <rect x="24" y="32" width="16" height="16" fill="#fafafa" />
            </svg>

            <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400">
              <span>8-BIT LP</span>
              <span className={isPlaying ? "text-amber-400 font-bold" : ""}>
                {isPlaying ? "● ON AIR" : "SIDE A"}
              </span>
            </div>

            <div className="space-y-0.5 relative z-10">
              <span className="block text-[11px] font-extrabold tracking-tight text-white leading-tight">
                IN THE END
              </span>
              <span className="block text-[8.5px] font-mono text-amber-400 uppercase tracking-wider">
                Linkin Park
              </span>
              <span className="block text-[8px] font-mono text-zinc-400 pt-0.5">
                {isPlaying
                  ? isId
                    ? "Klik untuk jeda"
                    : "Click to pause"
                  : isId
                    ? "Klik putar MP3"
                    : "Click to spin"}
              </span>
            </div>
          </div>
        </button>
      </div>
    </>
  );
}
