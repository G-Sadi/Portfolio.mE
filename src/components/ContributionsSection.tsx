"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame, GitCommitHorizontal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { SectionHeader, StripedBand } from "./SectionDivider";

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

function buildDeterministicMatrix(totalTarget: number): ContributionDay[][] {
  const weeks = 52;
  const daysPerWeek = 7;
  const grid: ContributionDay[][] = [];
  const anchorMs = Date.UTC(2025, 11, 7);
  const msPerDay = 86_400_000;

  let rawSum = 0;
  const rawCounts: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      const idx = w * daysPerWeek + d;
      const hash = ((idx * 37 + w * 13 + d * 7) % 19) + ((w * 3 + d) % 5);
      const isWeekend = d === 0 || d === 6;
      const active = isWeekend ? hash > 12 : hash > 7;
      const count = active ? (hash % 8) + 1 : 0;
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
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [site.githubUsername]);

  return (
    <section id="contributions" className="scroll-mt-16">
      <StripedBand />
      <SectionHeader
        id="contributions"
        title="Contributions"
        rightSlot={
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-3.5" />
            <span>@{site.githubUsername}</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="px-5 py-6"
      >
        <div className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground">
                <GitCommitHorizontal className="size-3.5 text-emerald-400" />
                <strong>{totalCount.toLocaleString()}</strong> contributions in
                the last year
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
                <Flame className="size-3 text-amber-400" />
                {contributions.streakDays}d streak
              </span>
            </div>

            <span className="font-mono text-[11px] text-muted">
              {hoveredDay
                ? `${hoveredDay.count} on ${hoveredDay.date}`
                : "Hover a cell"}
            </span>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="min-w-[580px]">
              <div className="mb-1.5 grid grid-cols-12 pl-5 font-mono text-[10px] text-muted">
                {MONTH_LABELS.map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>

              <div className="flex gap-1">
                <div className="flex flex-col justify-between py-0.5 pr-1 font-mono text-[9px] text-muted/70">
                  <span>M</span>
                  <span>W</span>
                  <span>F</span>
                </div>

                <div className="grid flex-1 grid-cols-[repeat(52,minmax(0,1fr))] gap-[2.5px]">
                  {grid.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[2.5px]">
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

          <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-muted">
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
        </div>
      </motion.div>
    </section>
  );
}
