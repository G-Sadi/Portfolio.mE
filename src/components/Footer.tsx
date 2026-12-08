"use client";

import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Footer() {
  const { site, quote } = portfolioData;
  const currentYear = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Engineering Quote Banner */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/70 px-6 py-5 sm:flex-row sm:items-center">
          <blockquote className="text-sm font-medium tracking-tight text-foreground sm:text-base">
            “{quote.text}”
          </blockquote>
          <cite className="font-mono text-xs text-muted not-italic">
            — {quote.author}
          </cite>
        </div>

        {/* Bottom Meta Row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-xs font-semibold text-foreground">
              {site.monogram}
            </span>
            <div className="text-xs text-muted">
              <span className="font-medium text-foreground">{site.name}</span>
              <span className="mx-2 text-border-strong">·</span>
              <span>© {currentYear}</span>
              <span className="mx-2 hidden text-border-strong sm:inline">·</span>
              <span className="hidden sm:inline">
                Crafted in {site.craftedIn}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted md:inline-flex">
              <kbd className="rounded border border-border-strong bg-surface px-1.5 py-0.5 text-foreground">
                Ctrl K
              </kbd>
              <span>search</span>
              <span className="mx-1 text-border-strong">·</span>
              <kbd className="rounded border border-border-strong bg-surface px-1.5 py-0.5 text-foreground">
                T
              </kbd>
              <span>theme</span>
            </span>

            <div className="flex items-center gap-2">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
