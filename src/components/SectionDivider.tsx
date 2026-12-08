"use client";

import type { ReactNode } from "react";
import { Link2 } from "lucide-react";

export function StripedBand() {
  return (
    <div
      aria-hidden="true"
      className="relative left-1/2 flex h-6 w-screen shrink-0 -translate-x-1/2 border-y border-neutral-200/90 dark:border-neutral-800 dark:opacity-60"
    >
      <div className="striped-band absolute inset-0" />
    </div>
  );
}

interface SectionHeaderProps {
  id: string;
  title: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({ id, title, rightSlot }: SectionHeaderProps) {
  return (
    <div className="relative flex w-full items-center justify-between gap-3 py-1.5 text-2xl font-normal transition-shadow duration-300 after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-screen after:-translate-x-1/2 after:bg-neutral-200/70 after:content-[''] sm:text-3xl dark:after:bg-neutral-800/80">
      <h2 className="relative px-5 text-foreground">
        <a
          href={`#${id}`}
          aria-label={`Link to ${title}`}
          title={`Link to ${title}`}
          className="absolute top-1/2 -left-1 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-neutral-500 transition-colors duration-150 hover:bg-surface-elevated hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none dark:text-neutral-400"
        >
          <Link2 className="size-4" aria-hidden="true" />
        </a>
        {title}
      </h2>

      {rightSlot && <div className="shrink-0 pr-5">{rightSlot}</div>}
    </div>
  );
}
