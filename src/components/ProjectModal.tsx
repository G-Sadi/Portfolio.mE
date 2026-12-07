"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.year}
                  </span>
                  <span className="font-mono text-xs text-accent-cyan">
                    · {project.metrics}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.impactSummary}
            </p>

            {/* Case Study Breakdown */}
            <div className="mt-6 space-y-5 border-t border-border-subtle pt-6">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
                  01 · Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
                  02 · Architecture
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  {project.caseStudy.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
                  03 · Key Engineering Decisions
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.caseStudy.decisions.map((decision, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <Layers className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-elevated/70 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-emerald-400 uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>04 · Outcome</span>
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                  {project.caseStudy.outcome}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <span className="font-mono text-[11px] text-muted">
                Press <kbd className="rounded border border-border-strong px-1.5 py-0.5">Esc</kbd> to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
