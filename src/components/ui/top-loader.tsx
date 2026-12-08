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
      {/* Initial Editorial Preloader (Smooth Typographic Reveal, No Progress Bar) */}
      <AnimatePresence>
        {showPreloader && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: -16,
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-[99998] flex items-center justify-center bg-background text-foreground"
          >
            <div className="flex flex-col items-center gap-4 px-6 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center"
              >
                <motion.span
                  animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.1, 0.35] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-2xl border border-foreground/30"
                />
                <span className="w-11 h-11 rounded-2xl bg-foreground text-background flex items-center justify-center font-mono font-bold text-sm tracking-tighter shadow-sm">
                  DR
                </span>
              </motion.div>

              <div className="space-y-1">
                <div className="overflow-hidden">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block text-base sm:text-lg font-extrabold font-display tracking-tight"
                  >
                    Darell Rangga
                  </motion.span>
                </div>

                <div className="overflow-hidden">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block text-[11px] font-mono text-muted-foreground uppercase tracking-[0.22em]"
                  >
                    Software Engineer · 2026
                  </motion.span>
                </div>
              </div>
            </div>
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
