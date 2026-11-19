"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/app/data/projects";
import { ArrowUpRight, Trophy, Sparkle } from "@phosphor-icons/react";
import { playMicroTick } from "@/lib/sound";

interface FannedCardDeckProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  isId: boolean;
}

export function FannedCardDeck({
  projects,
  onSelectProject,
  isId,
}: FannedCardDeckProps) {
  // Take up to 3 flagship systems projects
  const deckProjects = projects.slice(0, 3);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Deck styling configurations for 3-card fan
  const cardConfigs = [
    { rotate: -6, x: -50, y: 12, zIndex: 10 },
    { rotate: 0, x: 0, y: 0, zIndex: 20 },
    { rotate: 6, x: 50, y: 12, zIndex: 10 },
  ];

  return (
    <div className="w-full my-6 p-4 sm:p-6 rounded-3xl border border-border/70 bg-gradient-to-b from-card/80 to-muted/20 overflow-hidden relative">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Sparkle size={14} weight="fill" className="text-amber-500 shrink-0" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            {isId ? "Pameran 3D Dek Sistem Unggulan" : "Flagship Systems 3D Deck"}
          </span>
        </div>
        <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">
          {isId ? "Arahkan kursor & klik untuk telaah arsitektur" : "Hover to lift & click for architecture deep-dive"}
        </span>
      </div>

      {/* 3D Fanned Card Deck Container */}
      <div className="relative w-full h-[290px] sm:h-[320px] flex items-center justify-center pt-4 perspective-1000">
        {deckProjects.map((project, idx) => {
          const config = cardConfigs[idx] || { rotate: 0, x: 0, y: 0, zIndex: 10 };
          const isHovered = hoveredIdx === idx;

          return (
            <motion.div
              key={project.id}
              onClick={() => {
                playMicroTick();
                onSelectProject(project);
              }}
              onMouseEnter={() => {
                playMicroTick();
                setHoveredIdx(idx);
              }}
              onMouseLeave={() => setHoveredIdx(null)}
              initial={{
                rotate: config.rotate,
                x: config.x,
                y: config.y,
                scale: 0.96,
              }}
              animate={{
                rotate: isHovered ? 0 : config.rotate,
                x: isHovered ? (idx === 0 ? -60 : idx === 2 ? 60 : 0) : config.x,
                y: isHovered ? -22 : config.y,
                scale: isHovered ? 1.05 : 0.96,
                zIndex: isHovered ? 40 : config.zIndex,
              }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 26,
              }}
              style={{
                transformOrigin: "bottom center",
              }}
              className="absolute w-[240px] sm:w-[280px] rounded-2xl border border-border bg-card shadow-xl overflow-hidden cursor-pointer select-none group transform-gpu"
            >
              {/* Card Image Thumbnail */}
              <div className="relative w-full aspect-[16/10] bg-muted/60 overflow-hidden">
                {project.imageUrl && (
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="280px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                {/* Status Badges */}
                <div className="absolute top-2 left-2 flex items-center gap-1">
                  {project.id === "titik-aman" && (
                    <span className="px-1.5 py-0.5 rounded bg-background/90 text-[9px] font-mono font-bold text-amber-500 border border-border/80 flex items-center gap-1 shadow-xs">
                      <Trophy size={10} weight="fill" />
                      Juara 1
                    </span>
                  )}
                  {project.isLive && (
                    <span className="px-1.5 py-0.5 rounded bg-background/90 text-[9px] font-mono font-bold text-foreground border border-border/80 flex items-center gap-1 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
                    </span>
                  )}
                </div>

                <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-background/90 text-[9px] font-mono text-muted-foreground border border-border/70 tabular-nums">
                  {project.year}
                </span>
              </div>

              {/* Card Content Details */}
              <div className="p-3 space-y-1.5 bg-card">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-foreground font-display truncate">
                    {project.title}
                  </h4>
                  <ArrowUpRight size={12} weight="bold" className="text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                </div>

                <p className="text-[10.5px] text-muted-foreground line-clamp-1 leading-snug">
                  {project.shortDescription[isId ? "id" : "en"]}
                </p>

                {/* Tech Chips */}
                <div className="flex items-center gap-1 pt-1 overflow-hidden">
                  {project.tags.slice(0, 2).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-1.5 py-0.5 rounded bg-muted text-[9px] font-mono text-muted-foreground border border-border/50 shrink-0"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-auto text-[9.5px] font-mono font-bold text-foreground/80 group-hover:underline">
                    Deep-Dive ↗
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
