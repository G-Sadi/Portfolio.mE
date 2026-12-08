"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function OnThisPageRail() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ids = portfolioData.onThisPageLinks.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          const nextIdx = ids.indexOf(visible[0].target.id);
          if (nextIdx >= 0) setActiveIndex(nextIdx);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const translateY = activeIndex * 32;

  return (
    <nav
      aria-label="Table of contents"
      style={{ left: "calc(50% + 357.5px + 3rem)" }}
      className="fixed top-32 z-30 hidden max-h-[calc(100dvh-9rem)] w-44 overflow-y-auto bg-canvas py-2 min-[1180px]:block"
    >
      <p className="mb-3 flex items-center gap-3 px-3 text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
        On this page
        <span aria-hidden="true" className="h-px flex-1 bg-border-subtle" />
      </p>

      <div className="relative border-l border-border-subtle">
        {/* Sliding active highlight pill */}
        <span
          aria-hidden="true"
          style={{ transform: `translateY(${translateY}px)` }}
          className="pointer-events-none absolute inset-x-0 top-0 h-8 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
        >
          <span className="block h-full w-full rounded-md bg-surface-elevated ring-1 ring-black/[0.04] dark:ring-white/[0.05]" />
        </span>

        <ol className="relative">
          {portfolioData.onThisPageLinks.map((link, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  title={link.label}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={[
                    "group flex h-8 items-center px-3 text-[13px] leading-none transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none",
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted hover:text-foreground",
                  ].join(" ")}
                >
                  <span className="truncate transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 motion-reduce:transition-none">
                    {link.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        {/* Left sliding bar */}
        <span
          aria-hidden="true"
          style={{ transform: `translateY(${translateY}px)` }}
          className="pointer-events-none absolute top-0 left-0 h-8 w-0.5 -translate-x-px rounded-r-full bg-accent-cyan transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
        />
      </div>
    </nav>
  );
}
