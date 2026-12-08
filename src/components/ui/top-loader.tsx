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

    const hardCap = window.setTimeout(finishPreloader, 3000);

    const onReady = () => {
      window.setTimeout(finishPreloader, 2200);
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

              {/* Lively Floating Colored Pixel Blocks & Stars */}
              {[
                { x: "-140px", y: "-78px", color: "bg-sky-400", size: "w-2 h-2", delay: 0 },
                { x: "145px", y: "-70px", color: "bg-amber-400", size: "w-2.5 h-2.5", delay: 0.12 },
                { x: "-120px", y: "74px", color: "bg-teal-400", size: "w-2 h-2", delay: 0.22 },
                { x: "132px", y: "72px", color: "bg-blue-500", size: "w-2.5 h-2.5", delay: 0.08 },
                { x: "0px", y: "-112px", color: "bg-rose-400", size: "w-2 h-2", delay: 0.18 },
                { x: "-180px", y: "10px", color: "bg-cyan-300", size: "w-1.5 h-1.5", delay: 0.28 },
                { x: "180px", y: "-12px", color: "bg-indigo-400", size: "w-2 h-2", delay: 0.16 },
                { x: "-76px", y: "-115px", color: "bg-emerald-400", size: "w-1.5 h-1.5", delay: 0.34 },
                { x: "82px", y: "-108px", color: "bg-violet-400", size: "w-2 h-2", delay: 0.26 },
                { x: "-175px", y: "-52px", color: "bg-amber-300", size: "w-1.5 h-1.5", delay: 0.4 },
                { x: "172px", y: "48px", color: "bg-sky-300", size: "w-1.5 h-1.5", delay: 0.32 },
                { x: "-58px", y: "105px", color: "bg-pink-400", size: "w-2 h-2", delay: 0.36 },
                { x: "68px", y: "102px", color: "bg-teal-300", size: "w-1.5 h-1.5", delay: 0.2 },
                { x: "-210px", y: "48px", color: "bg-blue-400", size: "w-2 h-2", delay: 0.44 },
                { x: "205px", y: "-46px", color: "bg-emerald-300", size: "w-1.5 h-1.5", delay: 0.38 },
                { x: "0px", y: "118px", color: "bg-cyan-400", size: "w-2 h-2", delay: 0.3 },
              ].map((dot, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 0.95, 0.55, 0.95],
                    scale: [0, 1.25, 0.9, 1.1],
                    x: dot.x,
                    y: dot.y,
                  }}
                  transition={{
                    duration: 2.1,
                    delay: dot.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`pointer-events-none absolute ${dot.size} rounded-[2px] ${dot.color}`}
                />
              ))}

              <div className="flex flex-col items-center gap-5 text-center">
                {/* Pixel-Art Logo Crest + Rotating Orbital Pixel Frame */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-center justify-center"
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-3 rounded-2xl border border-dashed border-sky-400/55"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.2, 1], opacity: [0.45, 0.15, 0.45] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-blue-500/35 via-cyan-400/35 to-teal-400/35 blur-sm"
                  />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563eb] via-[#0ea5e9] to-[#14b8a6] p-2.5 flex items-center justify-center shadow-lg shadow-blue-500/30 border border-white/20">
                    {/* Crisp 12x12 Pixel-Art Spark & Monogram Crest */}
                    <svg
                      viewBox="0 0 12 12"
                      className="w-full h-full"
                      shapeRendering="crispEdges"
                      aria-hidden="true"
                    >
                      {/* Pixel "D" */}
                      <rect x="1" y="2" width="1" height="8" fill="#ffffff" />
                      <rect x="2" y="2" width="2" height="1" fill="#ffffff" />
                      <rect x="2" y="9" width="2" height="1" fill="#ffffff" />
                      <rect x="4" y="3" width="1" height="6" fill="#e0f2fe" />
                      {/* Pixel "R" */}
                      <rect x="6" y="2" width="1" height="8" fill="#ffffff" />
                      <rect x="7" y="2" width="3" height="1" fill="#ffffff" />
                      <rect x="7" y="5" width="3" height="1" fill="#e0f2fe" />
                      <rect x="10" y="3" width="1" height="2" fill="#e0f2fe" />
                      <rect x="9" y="6" width="1" height="2" fill="#fde047" />
                      <rect x="10" y="8" width="1" height="2" fill="#fde047" />
                      {/* Corner Pixel Sparkle */}
                      <rect x="10" y="1" width="1" height="1" fill="#fde047" />
                    </svg>
                  </div>
                </motion.div>

                {/* Staggered Name + Colorful Role Pills + Bouncing Pixel Dots */}
                <div className="space-y-3">
                  <div className="overflow-hidden">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.14,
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
                      delay: 0.3,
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

                  {/* Bouncing Pixel Squares Indicator (replaces progress bar) */}
                  <div className="flex items-center justify-center gap-1.5 pt-1">
                    {["bg-blue-400", "bg-sky-400", "bg-teal-400", "bg-amber-400"].map(
                      (color, idx) => (
                        <motion.span
                          key={idx}
                          animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: idx * 0.14,
                            ease: "easeInOut",
                          }}
                          className={`w-1.5 h-1.5 rounded-[1px] ${color}`}
                        />
                      ),
                    )}
                  </div>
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
