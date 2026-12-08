"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";

export function SkillsMatrix() {
  return (
    <section id="stack" className="scroll-mt-16">
      <div id="skills" className="scroll-mt-16" />
      <StripedBand />
      <SectionHeader id="stack" title="Skills" />

      <div className="divide-y divide-border-subtle px-5 py-2">
        {portfolioData.skills.map((group, idx) => (
          <motion.div
            key={group.number}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.35,
              delay: idx * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-baseline"
          >
            <div className="flex items-baseline gap-2.5 sm:col-span-4">
              <span className="font-mono text-xs text-muted">
                {group.number}
              </span>
              <h3 className="text-sm font-medium text-foreground">
                {group.category}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:col-span-8">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-xs text-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <span>{skill.name}</span>
                  {skill.learning && (
                    <span className="font-mono text-[10px] text-accent-cyan">
                      learning
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
