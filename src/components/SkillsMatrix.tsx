"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";
import { SkillBrandIcon } from "./SkillIcons";

export function SkillsMatrix() {
  return (
    <section id="stack" className="scroll-mt-16">
      <div id="skills" className="scroll-mt-16" />
      <StripedBand />
      <SectionHeader id="stack" title="Skills" />

      <div className="divide-y divide-border-subtle">
        {portfolioData.skills.map((group, idx) => (
          <motion.div
            key={group.number}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.35,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 sm:grid-cols-[205px_minmax(0,1fr)]"
          >
            {/* Left Numbered Category Cell with dashed vertical separator */}
            <div className="flex items-center gap-3 px-5 pt-4 pb-2 sm:border-r sm:border-dashed sm:border-border-subtle sm:py-5">
              <span className="font-mono text-xs font-medium text-accent-cyan">
                {group.number}
              </span>
              <h3 className="text-sm font-medium text-foreground sm:text-[15px]">
                {group.category}
              </h3>
            </div>

            {/* Right Skill Pills Cell */}
            <div className="flex flex-wrap items-center gap-2 px-5 pt-1 pb-5 sm:py-5">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground shadow-xs transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <SkillBrandIcon name={skill.name} />
                  <span>{skill.name}</span>
                  {skill.learning && (
                    <span className="font-mono text-[10px] font-normal text-accent-cyan">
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
