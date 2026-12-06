"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Flame, GitCommit } from "@phosphor-icons/react";
import fallbackData from "@/app/data/github-contributions.json";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GithubHeatmapProps {
  isId: boolean;
}

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-muted/70 border-border/50",
  1: "bg-emerald-500/25 border-emerald-500/30 dark:bg-emerald-500/20",
  2: "bg-emerald-500/50 border-emerald-500/50 dark:bg-emerald-500/45",
  3: "bg-emerald-500/75 border-emerald-500/70 dark:bg-emerald-500/70",
  4: "bg-emerald-500 border-emerald-400 dark:bg-emerald-400",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Renders an interactive 52-week GitHub contribution heatmap with live API
 * refresh and local JSON fallback.
 */
export function GithubHeatmap({ isId }: GithubHeatmapProps) {
  const [total, setTotal] = useState<number>(fallbackData.total);
  const [days, setDays] = useState<ContributionDay[]>(
    fallbackData.contributions,
  );
  const [isLive, setIsLive] = useState(false);
  const [publicRepos, setPublicRepos] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.user?.public_repos === "number") {
          setPublicRepos(data.user.public_repos);
        }
        if (
          data.contributions?.contributions &&
          Array.isArray(data.contributions.contributions) &&
          data.contributions.contributions.length > 0
        ) {
          setDays(data.contributions.contributions);
          if (typeof data.contributions.total === "number") {
            setTotal(data.contributions.total);
          }
          setIsLive(Boolean(data.contributions.isLive));
        }
      })
      .catch(() => {
        // Keep bundled fallback contributions silently
      });
    return () => {
      active = false;
    };
  }, []);

  const { weeks, monthLabels, activeDays, longestStreak } = useMemo(() => {
    if (days.length === 0) {
      return { weeks: [], monthLabels: [], activeDays: 0, longestStreak: 0 };
    }

    const parsedWeeks: Array<Array<ContributionDay | null>> = [];
    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const leadingEmpty = firstDate.getDay();

    let currentWeek: Array<ContributionDay | null> = Array(leadingEmpty).fill(
      null,
    );
    let activeCount = 0;
    let maxStreak = 0;
    let streak = 0;

    for (const day of days) {
      if (day.count > 0) {
        activeCount++;
        streak++;
        if (streak > maxStreak) maxStreak = streak;
      } else {
        streak = 0;
      }

      currentWeek.push(day);
      if (currentWeek.length === 7) {
        parsedWeeks.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      parsedWeeks.push(currentWeek);
    }

    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;
    parsedWeeks.forEach((week, idx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const m = new Date(`${firstValid.date}T00:00:00`).getMonth();
      if (m !== lastMonth) {
        labels.push({ weekIndex: idx, label: MONTH_NAMES[m] });
        lastMonth = m;
      }
    });

    return {
      weeks: parsedWeeks,
      monthLabels: labels,
      activeDays: activeCount,
      longestStreak: maxStreak,
    };
  }, [days]);

  const activeLegendText = hoveredDay
    ? `${hoveredDay.count} ${isId ? "kontribusi pada" : "contributions on"} ${hoveredDay.date}`
    : isId
      ? "Arahkan kursor ke kotak untuk detail harian"
      : "Hover any cell for daily contribution detail";

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3.5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono">
          <GitCommit size={15} className="text-emerald-500 shrink-0" />
          <span className="font-bold text-foreground">
            {isId ? "Peta Aktivitas GitHub" : "GitHub Activity Heatmap"}
          </span>
          <span
            className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
              isLive
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                : "bg-muted text-muted-foreground border-border/60"
            }`}
          >
            {isLive ? "LIVE" : "SNAPSHOT"}
          </span>
        </div>

        <a
          href="https://github.com/Rangga11268"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>@Rangga11268</span>
          {publicRepos !== null && (
            <span className="text-muted-foreground/70">
              ({publicRepos} repos)
            </span>
          )}
          <ArrowUpRight size={12} />
        </a>
      </div>

      {/* Summary Stats */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
        <div>
          <span className="text-foreground font-bold tabular-nums">
            {total.toLocaleString()}
          </span>{" "}
          <span className="text-muted-foreground">
            {isId ? "kontribusi (1 tahun)" : "contributions (last year)"}
          </span>
        </div>
        <div className="text-muted-foreground">
          <span className="text-foreground font-semibold tabular-nums">
            {activeDays}
          </span>{" "}
          {isId ? "hari aktif" : "active days"}
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Flame size={13} className="text-amber-500" />
          <span className="text-foreground font-semibold tabular-nums">
            {longestStreak}d
          </span>{" "}
          {isId ? "streak terpanjang" : "longest streak"}
        </div>
      </div>

      {/* Scrollable Heatmap Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[640px] space-y-1.5">
          {/* Month Labels */}
          <div className="relative h-4 text-[10px] font-mono text-muted-foreground">
            {monthLabels.map((m) => (
              <span
                key={`${m.weekIndex}-${m.label}`}
                style={{
                  left: `${(m.weekIndex / Math.max(weeks.length, 1)) * 100}%`,
                }}
                className="absolute top-0"
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* 53-week x 7-day Circular Dot Matrix Grid */}
          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
            onMouseLeave={() => setHoveredDay(null)}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                {week.map((day, dIdx) =>
                  day ? (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHoveredDay(day)}
                      onFocus={() => setHoveredDay(day)}
                      aria-label={`${day.count} contributions on ${day.date}`}
                      className={`w-full aspect-square rounded-full border flex items-center justify-center text-[6px] leading-none font-mono font-bold transition-transform hover:scale-150 hover:z-10 focus:outline-none focus:ring-1 focus:ring-foreground/50 ${
                        LEVEL_COLORS[Math.min(4, Math.max(0, day.level))]
                      } ${day.count > 0 ? "text-foreground/85 dark:text-black/80" : "text-transparent"}`}
                    >
                      {day.count > 0 && day.count <= 99 ? day.count : ""}
                    </button>
                  ) : (
                    <span
                      key={`empty-${wIdx}-${dIdx}`}
                      className="w-full aspect-square"
                    />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Legend & Tooltip Readout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-border/50 text-[11px] font-mono text-muted-foreground">
        <span className="truncate tabular-nums">{activeLegendText}</span>
        <div className="flex items-center gap-1.5 shrink-0">
          <span>{isId ? "Sedikit" : "Less"}</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className={`w-2.5 h-2.5 rounded-full border ${LEVEL_COLORS[lvl]}`}
            />
          ))}
          <span>{isId ? "Banyak" : "More"}</span>
        </div>
      </div>
    </div>
  );
}
