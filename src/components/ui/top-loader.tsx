"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Editorial initial-load Preloader + lightweight route-change top progress bar.
 * Styled to match the portfolio's monochrome studio aesthetic (zero blur, GPU-only exit).
 */
export function TopLoader() {
  const pathname = usePathname();

  // Initial page-load preloader state
  const [showPreloader, setShowPreloader] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [bootProgress, setBootProgress] = useState(12);

  // Route-change top bar state
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeProgress, setRouteProgress] = useState(0);
  const routeTimersRef = useRef<number[]>([]);

  const clearRouteTimers = () => {
    routeTimersRef.current.forEach((id) => window.clearTimeout(id));
    routeTimersRef.current = [];
  };

  // 1. Initial Page Load Preloader (guaranteed completion, never hangs)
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
      setBootProgress(100);
      window.setTimeout(() => setExiting(true), 140);
      window.setTimeout(() => setShowPreloader(false), 460);
    };

    const t1 = window.setTimeout(() => setBootProgress(48), 110);
    const t2 = window.setTimeout(() => setBootProgress(82), 260);
    const hardCap = window.setTimeout(finishPreloader, 900);

    const onReady = () => {
      window.setTimeout(finishPreloader, 360);
    };

    if (document.readyState === "complete") {
      onReady();
    } else {
      window.addEventListener("load", onReady, { once: true });
    }

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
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
      {/* Initial Editorial Preloader */}
      {showPreloader && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[99998] flex items-center justify-center bg-background text-foreground transition-all duration-300 ease-out ${
            exiting
              ? "opacity-0 -translate-y-2 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <div className="w-full max-w-xs px-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-foreground text-background flex items-center justify-center font-mono font-bold text-[11px] tracking-tighter shadow-xs">
                  DR
                </span>
                <div className="leading-tight">
                  <span className="text-xs font-bold font-display block tracking-tight">
                    Darell Rangga
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block">
                    Portfolio // 2026
                  </span>
                </div>
              </div>

              <span className="text-xs font-mono font-bold tabular-nums text-foreground">
                {String(bootProgress).padStart(2, "0")}%
              </span>
            </div>

            {/* Hairline 1px Editorial Progress Track */}
            <div className="w-full h-[2px] rounded-full bg-border overflow-hidden">
              <div
                className="h-full bg-foreground transition-[width] duration-200 ease-out"
                style={{ width: `${bootProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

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
