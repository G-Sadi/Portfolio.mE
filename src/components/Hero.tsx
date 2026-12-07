"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { portfolioData, type HeroTerminalTab } from "@/data/portfolio";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function getAccentClass(accent?: HeroTerminalTab["lines"][number]["accent"]) {
  switch (accent) {
    case "cyan":
      return "text-accent-cyan";
    case "indigo":
      return "text-accent";
    case "emerald":
      return "text-emerald-400";
    case "muted":
      return "text-muted";
    default:
      return "text-foreground";
  }
}

export function Hero() {
  const { hero, site } = portfolioData;
  const [activeTabId, setActiveTabId] = useState(hero.terminalTabs[0]?.id ?? "whoami");

  const activeTab =
    hero.terminalTabs.find((tab) => tab.id === activeTabId) ?? hero.terminalTabs[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Positioning & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          {/* Availability Pill */}
          <motion.div variants={itemVariants} className="mb-6 inline-flex">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                {hero.isAvailable && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-muted">
                {hero.availabilityText}
              </span>
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={itemVariants}
            className="mb-3 font-mono text-xs tracking-wider text-accent-cyan uppercase"
          >
            {hero.eyebrow}
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {hero.headlineStart}{" "}
            <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
              {hero.headlineAccent}
            </span>
          </motion.h1>

          {/* Positioning Statement */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          {/* Primary CTAs & Social Icons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-surface-elevated"
            >
              <Download className="h-4 w-4 text-accent" />
              <span>{hero.secondaryCtaLabel}</span>
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive macOS Developer Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/10 dark:shadow-black/50">
            {/* macOS Window Chrome */}
            <div className="flex items-center justify-between border-b border-border-subtle bg-surface-elevated/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <Terminal className="h-3 w-3 text-accent" />
                <span>{hero.terminalTitle}</span>
              </div>
              <span className="w-10" aria-hidden="true" />
            </div>

            {/* Interactive File Tabs */}
            <div
              role="tablist"
              aria-label="Developer profile tabs"
              className="flex items-center gap-1 border-b border-border-subtle bg-surface/60 px-3 pt-2"
            >
              {hero.terminalTabs.map((tab) => {
                const isActive = tab.id === activeTab?.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={[
                      "relative px-3 py-2 font-mono text-xs transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground",
                    ].join(" ")}
                  >
                    {tab.filename}
                    {isActive && (
                      <motion.span
                        layoutId="terminal-tab-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent to-accent-cyan"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Code / Output Viewport */}
            <div className="min-h-[230px] p-5 font-mono text-xs leading-6 sm:text-[13px]">
              <AnimatePresence mode="wait">
                {activeTab && (
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-1.5"
                  >
                    <div className="mb-3 flex items-center justify-between text-[11px] text-muted">
                      <span>{`// ${activeTab.language}`}</span>
                      <span>utf-8</span>
                    </div>

                    {activeTab.lines.map((line, index) => (
                      <div key={index} className="flex items-baseline gap-3">
                        <span className="w-4 shrink-0 text-right text-[11px] text-muted/50 select-none">
                          {index + 1}
                        </span>
                        <div className="min-w-0 break-words">
                          {line.key && (
                            <span className="text-muted">{line.key}: </span>
                          )}
                          <span className={getAccentClass(line.accent)}>
                            {line.value}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-center gap-3 pt-2">
                      <span className="w-4 shrink-0 text-right text-[11px] text-muted/50 select-none">
                        {activeTab.lines.length + 1}
                      </span>
                      <div className="flex items-center gap-1.5 text-muted">
                        <span className="text-accent-cyan">$</span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{
                            duration: 1.05,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="inline-block h-4 w-2 bg-accent-cyan"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
