"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Editorial initial-load Preloader (smooth typographic reveal, zero progress bar)
 * + lightweight route-change top indicator.
 */
export function TopLoader() {
  const pathname = usePathname();

  // Initial page-load preloader state
  const [showPreloader, setShowPreloader] = useState(true);

  // Route-change top bar state
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeProgress, setRouteProgress] = useState(0);
  const routeTimersRef = useRef<number[]>([]);

  const clearRouteTimers = () => {
    routeTimersRef.current.forEach((id) => window.clearTimeout(id));
    routeTimersRef.current = [];
  };

  // 1. Initial Page Load Preloader (longer hold, silky Framer Motion exit)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setShowPreloader(false);
      return;
    }

    let finished = false;
    const finishPreloader = () => {
      if (finished) return;
      finished = true;
      setShowPreloader(false);
    };

    const hardCap = window.setTimeout(finishPreloader, 2200);

    const onReady = () => {
      window.setTimeout(finishPreloader, 1450);
    };

    if (document.readyState === "complete") {
      onReady();
    } else {
      window.addEventListener("load", onReady, { once: true });
    }

    return () => {
      window.clearTimeout(hardCap);
      window.removeEventListener("load", onReady);
    };
  }, []);

  // 2. Finish route-change bar when pathname updates
  useEffect(() => {
    if (!routeLoading) return;
    clearRouteTimers();
    setRouteProgress(100);
    const timeout = window.setTimeout(() => {
      setRouteLoading(false);
      setRouteProgress(0);
    }, 220);
    return () => window.clearTimeout(timeout);
  }, [pathname, routeLoading]);

  // 3. Trigger route-change bar on internal non-hash link clicks
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("/") &&
        !href.startsWith("/#") &&
        !target.getAttribute("target") &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey
      ) {
        const currentUrl = window.location.pathname + window.location.search;
        if (href !== currentUrl) {
          clearRouteTimers();
          setRouteLoading(true);
          setRouteProgress(30);

          const t1 = window.setTimeout(() => setRouteProgress(70), 100);
          const t2 = window.setTimeout(() => setRouteProgress(88), 350);
          routeTimersRef.current = [t1, t2];
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => {
      clearRouteTimers();
      document.removeEventListener("click", handleAnchorClick, {
        capture: true,
      });
    };
  }, []);

  return (
    <>
      {/* Initial Editorial Preloader (Colorful, Lively & Smooth Split-Curtain Exit) */}
      <AnimatePresence>
        {showPreloader && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 1,
              pointerEvents: "none",
              transition: { duration: 0.95 },
            }}
            className="fixed inset-0 z-[99998] overflow-hidden"
          >
            {/* Top Split Curtain */}
            <motion.div
              initial={{ y: "0%" }}
              exit={{
                y: "-100%",
                transition: {
                  duration: 0.85,
                  delay: 0.14,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
              className="absolute inset-x-0 top-0 h-1/2 bg-background overflow-hidden border-b border-sky-400/25"
            >
              <div className="absolute -bottom-24 left-1/4 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />
              <div className="absolute -bottom-20 right-1/4 w-64 h-64 rounded-full bg-cyan-400/20 blur-3xl" />
            </motion.div>

            {/* Bottom Split Curtain */}
            <motion.div
              initial={{ y: "0%" }}
              exit={{
                y: "100%",
                transition: {
                  duration: 0.85,
                  delay: 0.14,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
              className="absolute inset-x-0 bottom-0 h-1/2 bg-background overflow-hidden border-t border-teal-400/25"
            >
              <div className="absolute -top-24 left-1/3 w-72 h-72 rounded-full bg-teal-400/18 blur-3xl" />
              <div className="absolute -top-16 right-1/3 w-56 h-56 rounded-full bg-amber-400/15 blur-3xl" />
            </motion.div>

            {/* Centerpiece Stage (Fades & scales cleanly right as curtains part) */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: -20,
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              }}
              className="relative z-10 flex h-full w-full items-center justify-center px-6"
            >
              {/* Subtle Architectural Grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Lively Floating Colored Pixel Sparkles */}
              {[
                { x: "-130px", y: "-70px", color: "bg-sky-400", delay: 0 },
                { x: "135px", y: "-62px", color: "bg-amber-400", delay: 0.15 },
                { x: "-115px", y: "68px", color: "bg-teal-400", delay: 0.25 },
                { x: "125px", y: "64px", color: "bg-blue-500", delay: 0.1 },
                { x: "0px", y: "-98px", color: "bg-rose-400", delay: 0.2 },
                { x: "-165px", y: "8px", color: "bg-cyan-300", delay: 0.3 },
                { x: "165px", y: "-8px", color: "bg-indigo-400", delay: 0.18 },
              ].map((dot, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 0.95, 0.65, 0.95],
                    scale: [0, 1.2, 0.9, 1.1],
                    x: dot.x,
                    y: dot.y,
                  }}
                  transition={{
                    duration: 1.6,
                    delay: dot.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`pointer-events-none absolute w-2 h-2 rounded-[2px] ${dot.color}`}
                />
              ))}

              <div className="flex flex-col items-center gap-5 text-center">
                {/* Colorful Gradient DR Badge + Rotating Orbital Ring */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-center justify-center"
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-2.5 rounded-2xl border border-dashed border-sky-400/50"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.15, 0.45] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-500/30 via-cyan-400/30 to-teal-400/30 blur-sm"
                  />
                  <span className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563eb] via-[#0ea5e9] to-[#14b8a6] text-white flex items-center justify-center font-mono font-extrabold text-sm tracking-tighter shadow-lg shadow-blue-500/25">
                    DR
                  </span>
                </motion.div>

                {/* Staggered Name + Colorful Role Pills */}
                <div className="space-y-2.5">
                  <div className="overflow-hidden">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block text-xl sm:text-2xl font-extrabold font-display tracking-tight bg-gradient-to-r from-foreground via-sky-400 to-teal-400 bg-clip-text text-transparent"
                    >
                      Darell Rangga
                    </motion.span>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px] font-semibold"
                  >
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30">
                      Fullstack
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-400 border border-teal-500/30">
                      AI Systems
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      2026
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Route-Change Top Bar */}
      {(routeLoading || routeProgress > 0) && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-[99999] h-[2px] pointer-events-none bg-transparent overflow-hidden"
        >
          <div
            className="h-full bg-foreground transition-all duration-200 ease-out"
            style={{
              width: `${routeProgress}%`,
              opacity: routeProgress === 100 ? 0 : 1,
              transition:
                routeProgress === 100
                  ? "width 0.15s ease-out, opacity 0.2s ease-in 0.1s"
                  : "width 0.25s ease-out",
            }}
          />
        </div>
      )}
    </>
  );
}
