"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { portfolioData, type ExperienceItem } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";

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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-muted">{item.company}</p>
          <h3 className="mt-1 text-lg font-medium tracking-tight text-foreground">
            {item.role}
          </h3>
        </div>
        <span className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
          {item.location}
        </span>
      </div>

      {/* Structured 3-column metadata grid matching avesh.tech */}
      <dl className="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-border-subtle bg-surface-elevated/50 p-3 sm:grid-cols-3">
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

      <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
        {item.summary}
      </p>

      {item.expandedDetails.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 font-mono text-xs text-accent-cyan transition-colors hover:underline"
          >
            <span>{expanded ? "Show less" : "Read more"}</span>
            <ChevronDown
              className={[
                "size-3.5 transition-transform duration-200",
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
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-1.5 border-t border-border-subtle pt-3">
                  {item.expandedDetails.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan"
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

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-3">
        {item.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-16">
      <StripedBand />
      <SectionHeader id="experience" title="Experience" />

      <div className="space-y-4 px-5 py-6">
        {portfolioData.experience.map((item, idx) => (
          <ExperienceCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
