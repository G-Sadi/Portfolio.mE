"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { WORLD_COUNTRY_PATHS } from "@/data/worldMapPaths";
import {
  checkOwnerMode,
  fetchGlobalReachSnapshot,
  startEngagedVisitorTracker,
  type LiveGlobalReachSnapshot,
} from "@/lib/visitorTracker";
import { SectionHeader, StripedBand } from "./SectionDivider";

interface HoveredCountry {
  name: string;
  visitors: number;
}

export function GlobalReachSection() {
  const [snapshot, setSnapshot] = useState<LiveGlobalReachSnapshot>(
    portfolioData.globalReach
  );
  const [ownerReason, setOwnerReason] = useState<"localhost" | "owner-flag" | null>(
    null
  );
  const [hovered, setHovered] = useState<HoveredCountry | null>(null);

  useEffect(() => {
    let active = true;
    const { isOwner, reason } = checkOwnerMode();

    void fetchGlobalReachSnapshot().then((data) => {
      if (!active) return;
      setSnapshot(data);
      if (isOwner) setOwnerReason(reason);
    });

    const stopTracking = startEngagedVisitorTracker((updated) => {
      if (active) setSnapshot(updated);
    });

    return () => {
      active = false;
      stopTracking();
    };
  }, []);

  const { totalVisitors, visitorsByCountry } = snapshot;

  return (
    <section id="global-reach" className="scroll-mt-16">
      <StripedBand />
      <SectionHeader
        id="global-reach"
        title="Global reach"
        rightSlot={
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-wider uppercase">
            {ownerReason && (
              <span
                title="Your browser is excluded from visitor counts (use ?owner=0 to test counting)"
                className="hidden rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 text-[10px] font-medium text-accent-cyan sm:inline-flex"
              >
                Owner · Excluded
              </span>
            )}
            <span className="text-muted">Total Visitors</span>
            <span className="font-semibold text-foreground tabular-nums">
              {totalVisitors}
            </span>
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="px-5 py-6"
      >
        <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-surface p-3 sm:p-4">
          {/* Interactive World Map */}
          <svg
            viewBox="0 0 800 420"
            role="img"
            aria-label="Global reach live visitor map"
            className="h-auto w-full select-none"
            onMouseLeave={() => setHovered(null)}
          >
            {WORLD_COUNTRY_PATHS.map((country) => {
              const visitors = visitorsByCountry[country.name] ?? 0;
              const hasVisitors = visitors > 0;
              const isHovered = hovered?.name === country.name;

              return (
                <path
                  key={country.id}
                  d={country.d}
                  onMouseEnter={() => setHovered({ name: country.name, visitors })}
                  className={[
                    "transition-colors duration-150",
                    hasVisitors
                      ? isHovered
                        ? "fill-accent-cyan stroke-zinc-950/70 dark:stroke-zinc-950"
                        : "fill-accent-cyan/80 stroke-zinc-950/50 dark:stroke-zinc-950/80"
                      : isHovered
                        ? "fill-zinc-300 stroke-zinc-400 dark:fill-zinc-700 dark:stroke-zinc-900"
                        : "fill-zinc-200/80 stroke-zinc-300 dark:fill-zinc-800/85 dark:stroke-zinc-950/90",
                  ].join(" ")}
                  strokeWidth={0.6}
                />
              );
            })}
          </svg>

          {/* Bottom Bar: Legend + Hover Status */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-4 font-mono text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-[3px] bg-accent-cyan"
                />
                <span>Visitors</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-[3px] border border-border-strong bg-zinc-200 dark:bg-zinc-800"
                />
                <span>No data</span>
              </span>
            </div>

            <div className="min-h-4 font-mono text-[11px] text-muted tabular-nums">
              {hovered ? (
                <span>
                  <span className="font-medium text-foreground">{hovered.name}</span>
                  {" · "}
                  {hovered.visitors > 0 ? (
                    <span className="text-accent-cyan">
                      {hovered.visitors} {hovered.visitors === 1 ? "visitor" : "visitors"}
                    </span>
                  ) : (
                    <span>No data</span>
                  )}
                </span>
              ) : (
                <span className="text-muted/70">Hover a country to inspect</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
