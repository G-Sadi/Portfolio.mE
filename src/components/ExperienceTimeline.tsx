"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, ChevronDown } from "lucide-react";
import { portfolioData, type ExperienceItem } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

function ExperienceCard({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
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

      <SpotlightCard className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs text-accent-cyan">
              <Briefcase className="h-3.5 w-3.5" />
              <span>{item.company}</span>
            </p>
            <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {item.role}
            </h3>
          </div>

          <span className="rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-muted">
            {item.location}
          </span>
        </div>

        {/* Structured Metadata Grid */}
        <dl className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-border-subtle bg-surface-elevated/50 p-3.5 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] tracking-wider text-muted uppercase">
              Employment Type
            </dt>
            <dd className="mt-0.5 text-xs font-medium text-foreground">
              {item.employmentType}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-wider text-muted uppercase">
              Employment Period
            </dt>
            <dd className="mt-0.5 font-mono text-xs text-foreground">
              {item.period}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-wider text-muted uppercase">
              Duration
            </dt>
            <dd className="mt-0.5 font-mono text-xs text-foreground">
              {item.duration}
            </dd>
          </div>
        </dl>

        {/* Impact Summary */}
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {item.summary}
        </p>

        {/* Expandable Deep-Dive Details */}
        {item.expandedDetails.length > 0 && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:text-accent-cyan"
            >
              <span>{expanded ? "Show less" : "Read more"}</span>
              <ChevronDown
                className={[
                  "h-3.5 w-3.5 transition-transform duration-200",
                  expanded ? "rotate-180" : "",
                ].join(" ")}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 space-y-2 border-t border-border-subtle pt-3">
                    {item.expandedDetails.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </div>
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
          {item.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-surface-elevated/80 px-2.5 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </motion.article>
  );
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
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
          Career & Leadership
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Experience
        </h2>
      </motion.div>

      <div ref={containerRef} className="relative mt-10 pl-7 sm:pl-10">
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

        <div className="space-y-6">
          {portfolioData.experience.map((item, idx) => (
            <ExperienceCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
