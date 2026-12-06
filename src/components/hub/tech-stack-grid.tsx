"use client";

import React from "react";
import { playMicroTick } from "@/lib/sound";

interface TechItem {
  name: string;
  badge: string;
  accent: string;
}

interface StackCategory {
  num: string;
  title: string;
  accent: string;
  items: TechItem[];
}

/**
 * 4-column categorized tech stack with sculpted 3D tactile keycap pills
 * and color-coded 3D mini-badges (0 KB external images, 60 FPS).
 */
export function TechStackGrid({ isId }: { isId: boolean }) {
  const categories: StackCategory[] = [
    {
      num: "01",
      title: isId ? "Bahasa" : "Languages",
      accent: "from-sky-400 to-blue-600",
      items: [
        { name: "TypeScript", badge: "TS", accent: "from-blue-500 to-blue-700 text-white" },
        { name: "Python 3.12", badge: "Py", accent: "from-amber-400 to-blue-600 text-white" },
        { name: "Rust", badge: "Rs", accent: "from-orange-500 to-red-700 text-white" },
        { name: "PHP 8", badge: "8", accent: "from-indigo-400 to-indigo-700 text-white" },
        { name: "Dart", badge: "Dt", accent: "from-cyan-400 to-teal-600 text-white" },
      ],
    },
    {
      num: "02",
      title: "Frontend & Mobile",
      accent: "from-emerald-400 to-teal-600",
      items: [
        { name: "Next.js 15", badge: "N", accent: "from-zinc-700 to-zinc-950 text-white" },
        { name: "React 19", badge: "⚛", accent: "from-cyan-400 to-sky-600 text-white" },
        { name: "Vue 3", badge: "V", accent: "from-emerald-400 to-green-600 text-white" },
        { name: "Tailwind v4", badge: "Tw", accent: "from-sky-400 to-cyan-600 text-white" },
        { name: "Flutter", badge: "Fl", accent: "from-blue-400 to-indigo-600 text-white" },
      ],
    },
    {
      num: "03",
      title: "Backend & AI/ML",
      accent: "from-rose-400 to-red-600",
      items: [
        { name: "Laravel 12", badge: "L", accent: "from-red-500 to-rose-700 text-white" },
        { name: "FastAPI", badge: "⚡", accent: "from-teal-400 to-emerald-600 text-white" },
        { name: "LightGBM", badge: "GB", accent: "from-lime-500 to-emerald-700 text-white" },
        { name: "PyTorch", badge: "Pt", accent: "from-orange-500 to-red-600 text-white" },
        { name: "RAG / NLP", badge: "AI", accent: "from-violet-500 to-purple-700 text-white" },
      ],
    },
    {
      num: "04",
      title: isId ? "Data & Infra" : "Tools & Infra",
      accent: "from-amber-400 to-orange-600",
      items: [
        { name: "PostgreSQL", badge: "Pg", accent: "from-blue-600 to-indigo-800 text-white" },
        { name: "MySQL", badge: "My", accent: "from-sky-500 to-amber-600 text-white" },
        { name: "Redis", badge: "Rd", accent: "from-red-500 to-red-700 text-white" },
        { name: "Docker", badge: "Dk", accent: "from-sky-400 to-blue-600 text-white" },
        { name: "Git & CI", badge: "Gt", accent: "from-orange-500 to-zinc-800 text-white" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
      {categories.map((group) => (
        <div
          key={group.num}
          className="p-3.5 rounded-2xl border border-border/75 bg-card/50 space-y-3"
        >
          {/* Category Header with 3D Number Cube */}
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span
              className={`w-5 h-5 rounded-md bg-gradient-to-b ${group.accent} text-white text-[9.5px] font-black flex items-center justify-center shadow-[0_2px_0_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] shrink-0`}
            >
              {group.num}
            </span>
            <span className="text-foreground font-bold uppercase tracking-wider truncate">
              {group.title}
            </span>
          </div>

          {/* 3D Tactile Tech Chips */}
          <div className="flex flex-wrap gap-1.5">
            {group.items.map((tech) => (
              <button
                key={tech.name}
                type="button"
                onClick={() => playMicroTick()}
                className="group inline-flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-lg bg-gradient-to-b from-background to-muted/80 border border-border/85 text-foreground font-mono text-[10.5px] font-semibold shadow-[0_2.5px_0_0_var(--border),inset_0_1px_0_rgba(255,255,255,0.14)] hover:-translate-y-0.5 active:translate-y-[1.5px] active:shadow-none transition-all cursor-pointer select-none"
              >
                <span
                  className={`w-4 h-4 rounded-[4px] bg-gradient-to-b ${tech.accent} text-[8px] font-black flex items-center justify-center shadow-[0_1.5px_0_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] shrink-0 group-hover:scale-110 transition-transform`}
                >
                  {tech.badge}
                </span>
                <span>{tech.name}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
