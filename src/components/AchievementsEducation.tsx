"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function AchievementsEducation() {
  return (
    <div className="space-y-16 py-8 sm:space-y-20">
      {/* Achievements Section */}
      <section id="achievements" className="scroll-mt-24 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            Recognition & Competitions
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Achievements
          </h2>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {portfolioData.achievements.map((item, idx) => (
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
              <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-cyan">
                      <Trophy className="h-3 w-3" />
                      {item.badge}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 font-mono text-[10px] text-muted">
                  <Award className="h-3 w-3 text-accent" />
                  <span>Verified milestone</span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="scroll-mt-24 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            Academic Foundation
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Education
          </h2>
        </motion.div>

        <div className="mt-8 space-y-5">
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated">
                      <GraduationCap className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {edu.institution}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-foreground/90">
                        {edu.degree}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {edu.location} · {edu.gpa}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 font-mono text-xs text-muted">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-5">
                  <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Core Coursework
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-border-subtle bg-surface-elevated/70 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {edu.highlights.length > 0 && (
                  <ul className="mt-5 space-y-1.5 border-t border-border-subtle pt-4">
                    {edu.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
