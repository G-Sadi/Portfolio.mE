"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, LayoutGrid, Server } from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

function CategoryIcon({ icon }: { icon: SkillCategory["icon"] }) {
  switch (icon) {
    case "code":
      return <Code2 className="h-4 w-4 text-accent-cyan" />;
    case "layout":
      return <LayoutGrid className="h-4 w-4 text-accent" />;
    case "server":
      return <Server className="h-4 w-4 text-accent-cyan" />;
    case "cloud":
      return <Cloud className="h-4 w-4 text-accent" />;
  }
}

export function SkillsMatrix() {
  return (
    <section id="skills" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            Technical Stack
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Skills & Engineering Matrix
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Tools and foundations I reach for to design, test, and ship
            reliable software.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {portfolioData.skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated">
                    <CategoryIcon icon={group.icon} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {group.category}
                    </h3>
                    <p className="text-xs text-muted">{group.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface-elevated/50 px-3.5 py-2.5 transition-colors hover:border-accent/40 hover:bg-surface-elevated"
                    >
                      <span className="text-xs font-medium text-foreground sm:text-sm">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
