"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export function OnThisPageRail() {
  const [activeId, setActiveId] = useState<string>(
    portfolioData.onThisPageLinks[0]?.id ?? "about"
  );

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
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="On this page"
      className="hidden xl:block"
    >
      <div className="sticky top-28 w-44">
        <p className="mb-3 font-mono text-[11px] font-medium tracking-wider text-muted uppercase">
          On this page
        </p>
        <ul className="relative space-y-1 border-l border-border-subtle">
          {portfolioData.onThisPageLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="toc-active-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute top-1 bottom-1 -left-px w-[2px] rounded-full bg-accent-cyan"
                  />
                )}
                <a
                  href={`#${link.id}`}
                  onClick={() => setActiveId(link.id)}
                  className={[
                    "block py-1.5 pl-3.5 text-xs transition-colors",
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted hover:text-foreground",
                  ].join(" ")}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
