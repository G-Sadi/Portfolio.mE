"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, Layers, Terminal } from "lucide-react";
import { portfolioData, type BentoHighlight } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

function HighlightIcon({ icon }: { icon: BentoHighlight["icon"] }) {
  switch (icon) {
    case "layers":
      return <Layers className="h-4 w-4 text-accent" />;
    case "cpu":
      return <Cpu className="h-4 w-4 text-accent-cyan" />;
    case "terminal":
      return <Terminal className="h-4 w-4 text-accent" />;
    case "globe":
      return <Globe className="h-4 w-4 text-accent-cyan" />;
  }
}

export function AboutBento() {
  const { about } = portfolioData;

  return (
    <section id="about" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          {/* Narrative Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
              {about.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {about.title}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Bento Highlight Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.highlights.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated">
                      <HighlightIcon icon={item.icon} />
                    </div>
                    {item.badge && (
                      <span className="rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-muted">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-xs text-muted">{item.label}</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                      {item.value}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
