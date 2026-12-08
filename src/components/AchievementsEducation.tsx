"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";

export function AchievementsEducation() {
  return (
    <>
      {/* Achievements */}
      <section id="achievements" className="scroll-mt-16">
        <StripedBand />
        <SectionHeader id="achievements" title="Achievements" />

        <ul className="divide-y divide-border-subtle px-5 py-2">
          {portfolioData.achievements.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-foreground sm:text-[15px]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.detail}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
                {item.date}
              </span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-16">
        <StripedBand />
        <SectionHeader id="education" title="Education" />

        <ul className="divide-y divide-border-subtle px-5 py-2">
          {portfolioData.education.map((edu, idx) => (
            <motion.li
              key={edu.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline"
            >
              <div>
                <h3 className="text-sm font-medium text-foreground sm:text-base">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  {edu.degree} · {edu.gpa}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted tabular-nums sm:text-sm">
                {edu.period}
              </span>
            </motion.li>
          ))}
        </ul>
      </section>
    </>
  );
}
