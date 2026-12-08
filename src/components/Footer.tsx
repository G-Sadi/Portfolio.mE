"use client";

import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { StripedBand } from "./SectionDivider";

export function Footer() {
  const { site, quote } = portfolioData;
  const currentYear = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer>
      <StripedBand />

      {/* Kent Beck Quote Banner matching avesh.tech */}
      <section className="flex flex-col items-center gap-6 px-8 py-12">
        <blockquote className="max-w-prose text-center text-base text-neutral-600 italic dark:text-neutral-300">
          “{quote.text}”
        </blockquote>
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-amber-500/70 dark:bg-amber-400/50" />
          <span className="text-sm font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            {quote.author}
          </span>
          <div className="h-px w-8 bg-amber-500/70 dark:bg-amber-400/50" />
        </div>
      </section>

      <StripedBand />

      {/* Attribution + Top Row */}
      <section className="pt-8 pb-24">
        <div className="flex flex-col items-center justify-center gap-3 px-4">
          <p className="text-center text-sm text-foreground/70">
            Design by <b className="text-foreground/95">{site.name}</b>
            <br />© {currentYear}. Crafted in {site.craftedIn}.
          </p>

          <div className="flex items-center gap-3 pt-1">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted sm:inline-flex">
              <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 text-foreground">
                Ctrl K
              </kbd>
              <span>search</span>
              <span>·</span>
              <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 text-foreground">
                T
              </kbd>
              <span>theme</span>
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <span>Top</span>
              <ArrowUp className="size-3" />
            </button>
          </div>
        </div>
      </section>

      <StripedBand />
    </footer>
  );
}
