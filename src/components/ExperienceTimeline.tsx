"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";
import { portfolioData, type TimelineKind } from "@/data/portfolio";

function TimelineBadge({ kind }: { kind: TimelineKind }) {
  switch (kind) {
    case "experience":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
          <Briefcase className="h-3 w-3" />
          Experience
        </span>
      );
    case "achievement":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-cyan">
          <Trophy className="h-3 w-3" />
          Achievement
        </span>
      );
    case "education":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
          <GraduationCap className="h-3 w-3" />
          Education
        </span>
      );
  }
}

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 65%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            Trajectory
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Experience, Education & Recognition
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative mt-12 pl-7 sm:pl-10">
          {/* Static Track Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-border-subtle sm:left-[15px]"
          />

          {/* Scroll-Animated Accent Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gradient-to-b from-accent via-accent-cyan to-emerald-400 sm:left-[15px]"
          />

          <div className="space-y-8">
            {portfolioData.timeline.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-7 flex h-6 w-6 items-center justify-center rounded-full border border-border-strong bg-canvas sm:-left-10 sm:h-8 sm:w-8"
                >
                  <span className="h-2 w-2 rounded-full bg-accent-cyan" />
                </span>

                <div className="rounded-2xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <TimelineBadge kind={item.kind} />
                    <span className="font-mono text-xs text-muted">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.organization} · {item.location}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4">
                      {item.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
