"use client";

import React from "react";
import { playMicroTick } from "@/lib/sound";

interface TechItem {
  name: string;
  accent: string;
  icon: React.ReactNode;
}

interface StackCategory {
  num: string;
  title: string;
  accent: string;
  items: TechItem[];
}

function BrandSvg({
  children,
  viewBox = "0 0 24 24",
}: {
  children: React.ReactNode;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className="w-3.5 h-3.5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/**
 * 2x2 categorized tech stack with large sculpted 3D keycap pills
 * and authentic vector brand logos (0 KB external assets, 60 FPS).
 */
export function TechStackGrid({ isId }: { isId: boolean }) {
  const categories: StackCategory[] = [
    {
      num: "01",
      title: isId ? "Bahasa Pemrograman" : "Languages",
      accent: "from-sky-400 to-blue-600",
      items: [
        {
          name: "TypeScript",
          accent: "from-[#3178c6] to-[#235a97] text-white",
          icon: (
            <BrandSvg>
              <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63c.504.349 1.045.622 1.62.818.575.197 1.158.295 1.747.295.308 0 .587-.026.838-.078a1.94 1.94 0 0 0 .623-.231.976.976 0 0 0 .383-.384 1.14 1.14 0 0 0 .128-.549c0-.205-.057-.39-.17-.554a1.79 1.79 0 0 0-.47-.464 4.826 4.826 0 0 0-.722-.405 18.6 18.6 0 0 0-.919-.405 7.45 7.45 0 0 1-1.263-.638 4.027 4.027 0 0 1-.965-.781 3.09 3.09 0 0 1-.616-1.017 3.857 3.857 0 0 1-.213-1.326c0-.61.124-1.14.371-1.592a3.35 3.35 0 0 1 1.012-1.117c.429-.298.926-.521 1.49-.669a6.88 6.88 0 0 1 1.787-.223zM10.427 12.24H14.5v-2.2H3.6v2.2h4.063v10.635h2.764z" />
            </BrandSvg>
          ),
        },
        {
          name: "Python 3.12",
          accent: "from-[#3776ab] to-[#234d70] text-[#ffd43b]",
          icon: (
            <BrandSvg>
              <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.403 3.35-3.403h5.766s3.24.052 3.24-3.131V3.195S18.28 0 11.914 0zm-3.2 1.845a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09z" />
              <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.403-3.35 3.403H9.451s-3.24-.052-3.24 3.131v5.333S5.72 24 12.086 24zm3.2-1.845a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z" />
            </BrandSvg>
          ),
        },
        {
          name: "Rust",
          accent: "from-[#ea580c] to-[#9a3412] text-white",
          icon: (
            <BrandSvg>
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 2.2a7.8 7.8 0 0 1 6.45 3.42l-1.56 1.13a5.86 5.86 0 0 0-4.89-2.55 5.86 5.86 0 0 0-5.8 5.8 5.86 5.86 0 0 0 5.8 5.8 5.8 5.8 0 0 0 4.58-2.22l1.62 1.15A7.8 7.8 0 1 1 12 4.2zm-2.5 5.1h4.1a2.2 2.2 0 0 1 1.6 3.7l1.3 2h-2.5l-1.1-1.7h-1.2v1.7H9.5zm2.2 1.8v1.6h1.7a.8.8 0 0 0 0-1.6z" />
            </BrandSvg>
          ),
        },
        {
          name: "PHP 8",
          accent: "from-[#777bb4] to-[#4f5b93] text-white",
          icon: (
            <BrandSvg>
              <ellipse cx="12" cy="12" rx="11" ry="6.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
              <path d="M6.2 14.8l.9-4.8h2.2c1.1 0 1.7.5 1.5 1.5-.2 1.1-.9 1.7-2.1 1.7H7.6l-.3 1.6zm1.6-2.5h.8c.6 0 .9-.3 1-.8.1-.4-.1-.6-.7-.6H8zm3.3 2.5l1.2-6.4h1.1l-.4 1.6h1c1 0 1.4.5 1.2 1.4l-.6 3.4h-1.1l.5-3.1c.1-.4 0-.6-.5-.6h-.9l-.6 3.7zm4.3 0l.9-4.8h2.2c1.1 0 1.7.5 1.5 1.5-.2 1.1-.9 1.7-2.1 1.7h-1.1l-.3 1.6zm1.6-2.5h.8c.6 0 .9-.3 1-.8.1-.4-.1-.6-.7-.6h-.9z" />
            </BrandSvg>
          ),
        },
        {
          name: "Dart",
          accent: "from-[#0175c2] to-[#005691] text-[#40c4ff]",
          icon: (
            <BrandSvg>
              <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm14.953 13.953h3.263V10.4L14.33 1.73c-.38-.362-.75-.52-1.184-.52-.298 0-.603.084-.953.26z" />
            </BrandSvg>
          ),
        },
      ],
    },
    {
      num: "02",
      title: "Frontend & Mobile",
      accent: "from-emerald-400 to-teal-600",
      items: [
        {
          name: "Next.js 15",
          accent: "from-zinc-700 to-zinc-950 text-white",
          icon: (
            <BrandSvg>
              <path d="M12 0a12 12 0 1 0 12 12A12 12 0 0 0 12 0zm5.2 17.7-7.7-9.9H8v8.4h1.4V9.8l6.7 8.7A9.8 9.8 0 0 1 12 21.8 9.8 9.8 0 1 1 21.8 12a9.7 9.7 0 0 1-4.6 5.7zM15.2 8h1.4v6.6l-1.4-1.8z" />
            </BrandSvg>
          ),
        },
        {
          name: "React 19",
          accent: "from-[#0ea5e9] to-[#0284c7] text-white",
          icon: (
            <BrandSvg>
              <circle cx="12" cy="12" r="2.2" />
              <ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
            </BrandSvg>
          ),
        },
        {
          name: "Vue 3",
          accent: "from-[#42b883] to-[#2c8a60] text-white",
          icon: (
            <BrandSvg>
              <path d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78ZM12 14.08 5.16 2.23h4.43L12 6.41l2.41-4.18h4.43Z" />
            </BrandSvg>
          ),
        },
        {
          name: "Tailwind v4",
          accent: "from-[#06b6d4] to-[#0e7490] text-white",
          icon: (
            <BrandSvg>
              <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
            </BrandSvg>
          ),
        },
        {
          name: "Flutter",
          accent: "from-[#027dfd] to-[#0553b1] text-white",
          icon: (
            <BrandSvg>
              <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
            </BrandSvg>
          ),
        },
      ],
    },
    {
      num: "03",
      title: "Backend & AI/ML",
      accent: "from-rose-400 to-red-600",
      items: [
        {
          name: "Laravel 12",
          accent: "from-[#ff2d20] to-[#b91c1c] text-white",
          icon: (
            <BrandSvg>
              <path d="M23.64 6.69l-4.53-2.61a.62.62 0 0 0-.62 0L14 6.69a.62.62 0 0 0-.31.54v4.84l-3.93-2.27V4.6a.62.62 0 0 0-.31-.54L4.92 1.45a.62.62 0 0 0-.62 0L-.23 4.06a.62.62 0 0 0 .31 1.15l4.22 2.44v5.2l-3.93 2.27a.62.62 0 0 0-.31.54v5.23a.62.62 0 0 0 .31.54l4.53 2.61a.62.62 0 0 0 .62 0l4.53-2.61a.62.62 0 0 0 .31-.54v-5.23l3.93 2.27v4.84a.62.62 0 0 0 .31.54l4.53 2.61a.62.62 0 0 0 .62 0l4.53-2.61a.62.62 0 0 0 .31-.54V7.23a.62.62 0 0 0-.31-.54zM5.23 2.7l3.29 1.9-3.29 1.9L1.94 4.6zm3.91 17.56l-3.91 2.26-3.91-2.26v-4.22l3.91 2.26 3.91-2.26zm9.65-14.92l3.29 1.9-3.29 1.9-3.29-1.9zm3.91 14.92l-3.91 2.26-3.91-2.26v-4.22l3.91 2.26 3.91-2.26z" />
            </BrandSvg>
          ),
        },
        {
          name: "FastAPI",
          accent: "from-[#009688] to-[#0f766e] text-white",
          icon: (
            <BrandSvg>
              <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.374-12-12-12zm-.624 21.62v-7.528H7.19L13.203 2.38v7.528h4.029L11.376 21.62z" />
            </BrandSvg>
          ),
        },
        {
          name: "LightGBM",
          accent: "from-[#65a30d] to-[#3f6212] text-white",
          icon: (
            <BrandSvg>
              <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5L17.5 8 12 11.5 6.5 8 12 4.5zM6 9.8l5 3.1v6.2l-5-3.1V9.8zm12 0v6.2l-5 3.1v-6.2l5-3.1z" />
            </BrandSvg>
          ),
        },
        {
          name: "PyTorch",
          accent: "from-[#ee4c2c] to-[#b91c1c] text-white",
          icon: (
            <BrandSvg>
              <path d="M12.005 0L4.952 7.053a9.865 9.865 0 0 0 0 14.022 9.866 9.866 0 0 0 14.022 0c3.984-3.9 3.986-10.205.084-14.106l-1.741 1.741a7.436 7.436 0 0 1 0 10.54 7.435 7.435 0 0 1-10.54 0 7.435 7.435 0 0 1 0-10.54l5.228-5.228zm4.486 4.028a1.326 1.326 0 1 0 0 2.652 1.326 1.326 0 0 0 0-2.652z" />
            </BrandSvg>
          ),
        },
        {
          name: "RAG / NLP",
          accent: "from-[#7c3aed] to-[#5b21b6] text-white",
          icon: (
            <BrandSvg>
              <path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2zm7 14l1.1 2.9L23 20l-2.9 1.1L19 24l-1.1-2.9L15 20l2.9-1.1L19 16zM5 16l.8 2.2L8 19l-2.2.8L5 22l-.8-2.2L2 19l2.2-.8L5 16z" />
            </BrandSvg>
          ),
        },
      ],
    },
    {
      num: "04",
      title: isId ? "Database & Infra" : "Tools & Infra",
      accent: "from-amber-400 to-orange-600",
      items: [
        {
          name: "PostgreSQL",
          accent: "from-[#336791] to-[#1d405c] text-white",
          icon: (
            <BrandSvg>
              <path d="M17.128 0a11.334 11.334 0 0 0-4.017.78c-.666-.22-1.362-.346-2.067-.374-2.55-.11-4.88 1.246-5.966 3.553-1.456 3.09-.95 7.43 1.074 10.67.98 1.568 2.228 2.75 3.635 3.41.52.244.82.78.79 1.353l-.05 1.15c-.06 1.38.94 2.57 2.31 2.74 1.39.17 2.66-.78 2.91-2.16l.28-1.57c.08-.46.46-.81.92-.86 2.1-.22 3.89-1.69 4.58-3.71.88-2.58.78-5.73-.17-8.46C20.36 3.44 18.88.53 17.128 0zm-1.92 5.42a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
            </BrandSvg>
          ),
        },
        {
          name: "MySQL",
          accent: "from-[#00758f] to-[#005062] text-[#f29111]",
          icon: (
            <BrandSvg>
              <path d="M21.8 16.5c-1.5-.9-3.6-1-5.2-.5-.4-.6-1-1.1-1.6-1.5 1.4-2.1 1.7-5 .6-7.3C14.3 4.5 11.6 3 8.8 3.2 5.9 3.4 3.4 5.3 2.5 8c-.6 1.9-.4 4 .5 5.7-.9.7-1.5 1.8-1.5 3 0 2.1 1.7 3.8 3.8 3.8h13.5c2.2 0 4-1.8 4-4 0-1.3-.6-2.5-1.6-3.2zM8.5 9.2a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 0 1-2.6 0z" />
            </BrandSvg>
          ),
        },
        {
          name: "Redis",
          accent: "from-[#dc382d] to-[#991b1b] text-white",
          icon: (
            <BrandSvg>
              <path d="M12 2L2 6.8l10 4.8 10-4.8L12 2zm0 7.6L2 14.4l10 4.8 10-4.8-10-4.8zm0 4.8L2 19.2 12 24l10-4.8-10-4.8z" />
            </BrandSvg>
          ),
        },
        {
          name: "Docker",
          accent: "from-[#2496ed] to-[#1d6fb8] text-white",
          icon: (
            <BrandSvg>
              <path d="M13.98 11.08h2.12v-2.1h-2.12zm-2.95 0h2.12v-2.1h-2.12zm-2.95 0h2.12v-2.1H8.08zm-2.95 0h2.12v-2.1H5.13zm2.95-2.95h2.12v-2.1H8.08zm2.95 0h2.12v-2.1h-2.12zm2.95 0h2.12v-2.1h-2.12zm-2.95-2.95h2.12v-2.1h-2.12zm11.68 6.45c-.62-.42-1.45-.58-2.2-.47-.22-.97-.86-1.78-1.65-2.24l-.34-.2-.22.33c-.44.67-.58 1.6-.42 2.42.1.51.34.98.69 1.36-.49.28-1.06.43-1.64.44H.67l-.06.38c-.18 1.24.02 2.52.57 3.63.77 1.54 2.08 2.68 3.74 3.24 1.38.47 2.88.58 4.35.42 2.97-.32 5.79-1.74 7.75-4.01 1.15-1.33 1.92-2.94 2.34-4.63.84.03 1.71-.14 2.41-.63l.32-.22z" />
            </BrandSvg>
          ),
        },
        {
          name: "Git & CI",
          accent: "from-[#f05032] to-[#b93820] text-white",
          icon: (
            <BrandSvg>
              <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
            </BrandSvg>
          ),
        },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
      {categories.map((group) => (
        <div
          key={group.num}
          className="h-full p-4 rounded-2xl border border-border/80 bg-card/55 space-y-3"
        >
          {/* Category Header with 3D Number Cube */}
          <div className="flex items-center gap-2.5 text-xs font-mono">
            <span
              className={`w-6 h-6 rounded-lg bg-gradient-to-b ${group.accent} text-white text-[10.5px] font-black flex items-center justify-center shadow-[0_2.5px_0_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] shrink-0`}
            >
              {group.num}
            </span>
            <span className="text-foreground font-bold uppercase tracking-wider truncate">
              {group.title}
            </span>
          </div>

          {/* Larger 3D Tactile Keycap Pills with Real Brand Logos */}
          <div className="flex flex-wrap gap-2">
            {group.items.map((tech) => (
              <button
                key={tech.name}
                type="button"
                onClick={() => playMicroTick()}
                className="group inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-gradient-to-b from-background to-muted/85 border border-border/85 text-foreground font-mono text-[11.5px] font-semibold shadow-[0_3px_0_0_var(--border),0_6px_12px_-4px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.16)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer select-none"
              >
                <span
                  className={`w-7 h-7 rounded-lg bg-gradient-to-b ${tech.accent} flex items-center justify-center shadow-[0_2.5px_0_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.38)] shrink-0 group-hover:scale-105 transition-transform`}
                >
                  {tech.icon}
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
