"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export function SkillsMatrix() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
          Technical Taxonomy
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Skills
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
          Core languages, frameworks, infrastructure, and engineering practices
          grouped by system layer.
        </p>
      </motion.div>

      <div className="mt-10 divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface">
        {portfolioData.skills.map((group, idx) => (
          <motion.div
            key={group.number}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-surface-elevated/35 sm:p-6 lg:grid-cols-12 lg:items-start lg:gap-6"
          >
            {/* Numbered Category Label */}
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium text-accent-cyan">
                  {group.number}
                </span>
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {group.category}
                </h3>
              </div>
              <p className="mt-1 pl-7 text-xs leading-relaxed text-muted">
                {group.subtitle}
              </p>
            </div>

            {/* Skill Pills */}
            <div className="flex flex-wrap gap-2 pl-7 lg:col-span-8 lg:pl-0">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-surface-elevated"
                >
                  <span>{skill.name}</span>
                  {skill.learning && (
                    <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent">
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
