"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AtSign, Bot, Check, FileText } from "lucide-react";
import { buildAgentProfileMarkdown, portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

export function Hero() {
  const { hero, site } = portfolioData;
  const [copiedAgent, setCopiedAgent] = useState(false);

  useEffect(() => {
    if (!copiedAgent) return;
    const timer = window.setTimeout(() => setCopiedAgent(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedAgent]);

  const handleCopyForAgents = async () => {
    const markdown = buildAgentProfileMarkdown();
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedAgent(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = markdown;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedAgent(true);
    }
  };

  return (
    <section id="top" className="flex flex-col items-start justify-center">
      {/* Top Identity Row matching avesh.tech */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full flex-wrap items-start gap-x-4 gap-y-3 p-5 md:h-full md:flex-nowrap md:items-stretch md:gap-0 md:p-0"
      >
        {/* Bespoke 'S' Emblem Square Box */}
        <div className="w-fit md:p-5">
          <div className="relative box-border flex size-24 items-center justify-center overflow-hidden rounded-[9px] border border-neutral-300 bg-surface select-none md:size-[120px] dark:border-neutral-700">
            {/* Subtle pixel grid inside emblem */}
            <svg
              viewBox="0 0 120 120"
              role="img"
              aria-label="Sadi S monogram emblem"
              className="size-full"
            >
              <defs>
                <pattern
                  id="s-emblem-grid"
                  width="12"
                  height="12"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="1.5"
                    cy="1.5"
                    r="0.8"
                    className="fill-foreground/15"
                  />
                </pattern>
                <linearGradient
                  id="s-cyber-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--accent-cyan)" />
                  <stop offset="55%" stopColor="var(--accent)" />
                  <stop offset="100%" stopColor="var(--cyber-pink)" />
                </linearGradient>
              </defs>

              <rect width="120" height="120" fill="url(#s-emblem-grid)" />

              {/* Subtle corner HUD ticks */}
              <path
                d="M8 16 V8 H16 M104 8 H112 V16 M8 104 V112 H16 M104 112 H112 V104"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                className="text-muted/40"
              />

              {/* Geometric pixel-inspired 'S' lettermark */}
              <path
                d="M82 34 H44 C37.4 34 34 37.4 34 44 V50 C34 56.6 37.4 60 44 60 H76 C82.6 60 86 63.4 86 70 V76 C86 82.6 82.6 86 76 86 H36"
                fill="none"
                stroke="url(#s-cyber-grad)"
                strokeWidth="10"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M82 34 H44 C37.4 34 34 37.4 34 44 V50 C34 56.6 37.4 60 44 60 H76 C82.6 60 86 63.4 86 70 V76 C86 82.6 82.6 86 76 86 H36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                className="text-foreground/30"
              />
            </svg>
          </div>
        </div>

        {/* Right Identity Details */}
        <div className="contents md:grid md:min-w-0 md:flex-1 md:grid-cols-[minmax(0,1fr)_auto] md:content-center md:items-center md:gap-x-3 md:gap-y-1">
          <div className="ml-auto flex shrink-0 flex-col items-end gap-2 self-start md:contents">
            <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1 md:col-start-2 md:row-start-1 md:justify-self-end md:pr-5">
              <span
                title={hero.statusTitle}
                className="inline-flex h-8 min-w-22 items-center justify-end gap-1.5 text-sm font-medium whitespace-nowrap text-green-700 dark:text-green-400"
              >
                <span
                  aria-hidden="true"
                  className="relative inline-flex size-2 shrink-0"
                >
                  {hero.isAvailable && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  )}
                  <span className="relative inline-flex size-2 rounded-full bg-green-500" />
                </span>
                <span className="inline-block min-w-[2ch] text-right tabular-nums">
                  {hero.onlineCount}
                </span>
                <span>online</span>
              </span>
            </div>
          </div>

          <h1 className="w-full text-[28px] leading-8 font-medium text-neutral-800 md:col-start-1 md:row-start-2 md:w-auto md:pb-0.5 md:text-3xl md:leading-9 dark:text-neutral-50">
            {site.name}
          </h1>

          <div className="flex w-full flex-wrap items-center gap-x-2 gap-y-1 md:col-start-1 md:row-start-3">
            <span className="text-sm font-semibold text-muted sm:text-base md:font-medium">
              {site.role}
            </span>

            <ul
              id="connect"
              className="-ml-1.5 flex flex-wrap items-center gap-0.5 md:-ml-0.5"
            >
              <li>
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Resume"
                  title="Resume"
                  className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                >
                  <FileText className="size-4" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Email"
                  title={site.email}
                  className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                >
                  <AtSign className="size-4" />
                </a>
              </li>
              <li>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                >
                  <GithubIcon className="size-4" />
                </a>
              </li>
              {site.socials.linkedin && !site.socials.linkedin.includes("EDIT_HERE") && (
                <li>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                  >
                    <LinkedinIcon className="size-4" />
                  </a>
                </li>
              )}
              {site.socials.youtube && (
                <li>
                  <a
                    href={site.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    title="YouTube"
                    className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                  >
                    <YoutubeIcon className="size-4" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Greeting + Copy for agents row matching avesh.tech */}
      <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-5 py-3">
        <span className="font-mono text-xs text-muted">{hero.greeting}</span>

        <button
          type="button"
          onClick={handleCopyForAgents}
          title="Copy structured Markdown summary for AI agents & recruiters"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
        >
          {copiedAgent ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Bot className="size-3.5 text-accent-cyan" />
              <span>Copy for agents</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
