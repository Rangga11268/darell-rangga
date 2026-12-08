"use client";

import { useLanguage } from "@/app/providers/language-provider";
import { playMicroTick } from "@/lib/sound";
import { ArrowUpRight, ArrowUp } from "@phosphor-icons/react";
import { PixelHorizonCanvas } from "@/components/hub/pixel-horizon-canvas";
import {
  GithubIcon,
  LinkedinIcon,
  XTwitterIcon,
  InstagramIcon,
  WhatsappIcon,
} from "@/components/ui/brand-icons";

export function Footer() {
  const { language } = useLanguage();
  const isId = language === "id";
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    playMicroTick();
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 mt-10 sm:mt-12 border-t border-border/70 bg-card/40">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-0 lg:border-x lg:border-border/60 space-y-6 sm:space-y-10">
        {/* 1. Floating Sign-Off Card ("Away from the keyboard.") */}
        <div className="rounded-2xl sm:rounded-3xl border border-border/80 bg-card p-5 sm:p-8 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] space-y-6 sm:space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 sm:gap-8">
            <div className="space-y-3 max-w-md">
              <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
                <span>{isId ? "Siap Kolaborasi" : "Open for Projects"}</span>
              </div>

              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-foreground font-display">
                {isId ? "Di luar jam ngoding." : "Away from the keyboard."}
              </h2>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {isId
                  ? "Kalau lagi jauh dari layar, biasanya saya nyeduh kopi, muter lagu Linkin Park, nonton Liverpool, atau main bareng kucing sebelum balik ngulik sistem lagi."
                  : "Off the clock, you’ll usually find me brewing a fresh cup, spinning Linkin Park, catching a Liverpool match, or hanging out with my cats before diving back into system design."}
              </p>

              <div className="pt-2 flex items-center gap-2.5 sm:gap-3">
                {/* Tactile Glossy 3D Cobalt Pill CTA */}
                <a
                  href="mailto:darellrangga@gmail.com"
                  onClick={() => playMicroTick()}
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-4 py-2.5 sm:py-2 rounded-full bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] text-white text-xs font-mono font-bold shadow-[0_4px_0_0_#1e3a8a,inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-[0_1px_0_0_#1e3a8a] transition-all"
                >
                  <span>{isId ? "Sapa Saya" : "Say hi"}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>

                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-full border border-border bg-muted/50 hover:bg-muted text-foreground text-xs font-mono font-semibold transition-colors cursor-pointer"
                >
                  <span>{isId ? "Kirim Pesan" : "Direct Inquiry"}</span>
                </button>
              </div>
            </div>

            {/* 3-Column Extended Footer Index */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-10 text-xs font-mono shrink-0">
              <div className="space-y-2.5">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  {isId ? "Navigasi" : "Navigate"}
                </span>
                <ul className="space-y-1.5 text-muted-foreground">
                  {[
                    { id: "overview", label: isId ? "01 Ringkasan" : "01 Overview" },
                    { id: "projects", label: isId ? "02 Karya" : "02 Works" },
                    { id: "architecture", label: isId ? "03 Arsitektur" : "03 Stack" },
                    { id: "experience", label: isId ? "04 Rekam Jejak" : "04 Career" },
                    { id: "contact", label: isId ? "05 Kontak" : "05 Contact" },
                  ].map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="hover:text-foreground transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  {isId ? "Terhubung" : "Connect"}
                </span>
                <ul className="space-y-1.5 text-muted-foreground">
                  <li>
                    <a href="https://github.com/Rangga11268" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/darellrangga/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#0a66c2] transition-colors">
                      <LinkedinIcon className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://x.com/ranggsdarell" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                      <XTwitterIcon className="w-3.5 h-3.5" />
                      <span>X / Twitter</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/darellrangga17/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#E4405F] transition-colors">
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>Instagram</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/628978638973" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-emerald-500 transition-colors">
                      <WhatsappIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1 space-y-2.5 pt-2 sm:pt-0 border-t border-border/50 sm:border-t-0">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  {isId ? "Ringkasan" : "Snapshot"}
                </span>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:block sm:space-y-1.5 text-muted-foreground">
                  <li className="text-foreground font-semibold">Fullstack &amp; AI Systems</li>
                  <li>12+ Production Apps</li>
                  <li>{isId ? "Juara 1 IT Bootcamp '26" : "1st Place IT Bootcamp '26"}</li>
                  <li>{isId ? "IPK 4.00 · Sistem Informasi" : "GPA 4.00 · Info Systems"}</li>
                  <li className="col-span-2 sm:col-span-1">Bekasi, ID (UTC+7)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Closing Signature Highlights Strip */}
          <div className="pt-5 border-t border-border/60 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
            {[
              {
                label: isId ? "Fokus Utama" : "Core Craft",
                value: "Next.js · Laravel · FastAPI",
              },
              {
                label: isId ? "Skala Produksi" : "Shipped",
                value: "12+ Client Systems",
              },
              {
                label: isId ? "Kepemimpinan" : "Leadership",
                value: isId ? "Lead 11 Engineers" : "Led 11 Engineers",
              },
              {
                label: isId ? "Ketersediaan" : "Availability",
                value: isId ? "Full-time / Konsultasi" : "Full-time / Advisory",
              },
            ].map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </span>
                <span className="block text-xs font-semibold text-foreground">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Editorial Quote + Copyright & Location Strip */}
        <div className="space-y-4 px-1 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="italic text-muted-foreground font-serif sm:text-[13px]">
              &ldquo;Simplicity is prerequisite for reliability.&rdquo;{" "}
              <span className="not-italic font-mono text-[11px] text-muted-foreground/70">
                — Edsger W. Dijkstra
              </span>
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("top")}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-foreground transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>{isId ? "Kembali ke atas" : "Back to top"}</span>
              <ArrowUp size={12} weight="bold" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-card/85 border border-border/75 shadow-xs">
              <div className="w-5 h-5 rounded-md bg-foreground text-background flex items-center justify-center font-mono font-black text-[9.5px]">
                DR
              </div>
              <span className="text-xs font-mono text-foreground">
                &copy; {currentYear} Darell Rangga.{" "}
                {isId ? "Hak cipta dilindungi." : "All rights reserved."}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/85 border border-border/75 text-[10.5px] font-mono font-bold text-foreground tracking-wider uppercase shadow-xs">
              <span>BEKASI, ID • NEXT.JS 15</span>
            </div>
          </div>
        </div>

        {/* 3. Full-Bleed Unobstructed Procedural Pixel-Art Waterfall Horizon (flush to bottom) */}
        <div className="-mx-4 sm:-mx-8 lg:-mx-10">
          <PixelHorizonCanvas />
        </div>
      </div>
    </footer>
  );
}
