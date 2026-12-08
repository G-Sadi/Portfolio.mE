"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame, GitCommitHorizontal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { SpotlightCard } from "./SpotlightCard";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const MONTH_LABELS = [
  "Dec",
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
];

/**
 * Deterministic 52-week x 7-day fallback contribution matrix so SSR/static
 * prerendering matches client hydration with zero randomness or `new Date()`.
 */
function buildDeterministicMatrix(totalTarget: number): ContributionDay[][] {
  const weeks = 52;
  const daysPerWeek = 7;
  const grid: ContributionDay[][] = [];

  // Fixed UTC anchor date (Sunday 52 weeks prior to Dec 2026)
  const anchorMs = Date.UTC(2025, 11, 7);
  const msPerDay = 86_400_000;

  let rawSum = 0;
  const rawCounts: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      const idx = w * daysPerWeek + d;
      // Deterministic pseudo-random signal with realistic weekday bias
      const hash = ((idx * 37 + w * 13 + d * 7) % 19) + ((w * 3 + d) % 5);
      const isWeekend = d === 0 || d === 6;
      const active = isWeekend ? hash > 12 : hash > 7;
      const count = active ? ((hash % 8) + 1) : 0;
      col.push(count);
      rawSum += count;
    }
    rawCounts.push(col);
  }

  const scale = rawSum > 0 ? totalTarget / rawSum : 1;

  for (let w = 0; w < weeks; w++) {
    const weekDays: ContributionDay[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      const dayOffset = w * daysPerWeek + d;
      const dt = new Date(anchorMs + dayOffset * msPerDay);
      const isoDate = dt.toISOString().slice(0, 10);
      const count = Math.round(rawCounts[w][d] * scale);
      const level: 0 | 1 | 2 | 3 | 4 =
        count === 0
          ? 0
          : count <= 2
            ? 1
            : count <= 4
              ? 2
              : count <= 7
                ? 3
                : 4;
      weekDays.push({ date: isoDate, count, level });
    }
    grid.push(weekDays);
  }

  return grid;
}

function getLevelClass(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return "bg-surface-elevated border-border-subtle/70";
    case 1:
      return "bg-emerald-500/25 border-emerald-500/30";
    case 2:
      return "bg-emerald-500/45 border-emerald-500/40";
    case 3:
      return "bg-emerald-500/75 border-emerald-400/50";
    case 4:
      return "bg-emerald-400 border-emerald-300/60";
  }
}

export function ContributionsSection() {
  const { contributions, site } = portfolioData;
  const fallbackGrid = useMemo(
    () => buildDeterministicMatrix(contributions.totalLastYear),
    [contributions.totalLastYear]
  );

  const [grid, setGrid] = useState<ContributionDay[][]>(fallbackGrid);
  const [totalCount, setTotalCount] = useState<number>(
    contributions.totalLastYear
  );
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  // Optionally hydrate live public GitHub contributions when username is customized
  useEffect(() => {
    const username = site.githubUsername.trim();
    if (!username || username.includes("EDIT_HERE")) return;

    let cancelled = false;
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          payload: {
            total?: { lastYear?: number };
            contributions?: Array<{
              date: string;
              count: number;
              level: 0 | 1 | 2 | 3 | 4;
            }>;
          } | null
        ) => {
          if (cancelled || !payload?.contributions?.length) return;

          const flat = payload.contributions.slice(-364);
          const weeks: ContributionDay[][] = [];
          for (let i = 0; i < flat.length; i += 7) {
            weeks.push(flat.slice(i, i + 7));
          }

          if (weeks.length > 0) {
            setGrid(weeks);
            if (typeof payload.total?.lastYear === "number") {
              setTotalCount(payload.total.lastYear);
            }
          }
        }
      )
      .catch(() => {
        // Keep deterministic fallback cleanly on network failure
      });

    return () => {
      cancelled = true;
    };
  }, [site.githubUsername]);

  return (
    <section id="contributions" className="scroll-mt-24 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            {contributions.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {contributions.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            {contributions.note}
          </p>
        </div>

        <a
          href={site.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground sm:self-auto"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          <span>@{site.githubUsername}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8"
      >
        <SpotlightCard className="p-5 sm:p-6">
          {/* Top Summary Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
                <GitCommitHorizontal className="h-4 w-4 text-emerald-400" />
                <span>
                  <strong className="font-semibold">
                    {totalCount.toLocaleString()}
                  </strong>{" "}
                  contributions in the last year
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-muted">
                <Flame className="h-3 w-3 text-amber-400" />
                {contributions.streakDays}-day peak streak
              </span>
            </div>

            <span className="min-h-[18px] font-mono text-[11px] text-muted">
              {hoveredDay
                ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? "" : "s"} on ${hoveredDay.date}`
                : "Hover any cell to inspect daily activity"}
            </span>
          </div>

          {/* 52-week Contribution Grid */}
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[660px]">
              {/* Month Markers */}
              <div className="mb-2 grid grid-cols-12 pl-6 font-mono text-[10px] text-muted">
                {MONTH_LABELS.map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>

              <div className="flex gap-1.5">
                {/* Weekday Labels */}
                <div className="flex flex-col justify-between py-0.5 pr-1 font-mono text-[10px] text-muted/70">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* Week Columns */}
                <div className="grid flex-1 grid-cols-[repeat(52,minmax(0,1fr))] gap-[3px]">
                  {grid.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day) => (
                        <div
                          key={day.date}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          aria-label={`${day.count} contributions on ${day.date}`}
                          className={[
                            "aspect-square w-full rounded-[2px] border transition-transform duration-150 hover:scale-125",
                            getLevelClass(day.level),
                          ].join(" ")}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Intensity Legend */}
          <div className="mt-4 flex items-center justify-end gap-2 font-mono text-[10px] text-muted">
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className={[
                  "h-2.5 w-2.5 rounded-[2px] border",
                  getLevelClass(lvl),
                ].join(" ")}
              />
            ))}
            <span>More</span>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
