"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { ProjectModal } from "./ProjectModal";
import { SectionHeader, StripedBand } from "./SectionDivider";
import { SpotlightCard } from "./SpotlightCard";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI / Systems",
  "Open Source",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleOpenProject = (event: Event) => {
      const custom = event as CustomEvent<{ id?: string }>;
      const found = portfolioData.projects.find(
        (p) => p.id === custom.detail?.id
      );
      if (found) setActiveProject(found);
    };

    window.addEventListener("open-project-case-study", handleOpenProject);
    return () =>
      window.removeEventListener("open-project-case-study", handleOpenProject);
  }, []);

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section id="projects" className="scroll-mt-16">
      <StripedBand />
      <SectionHeader
        id="projects"
        title="Projects"
        rightSlot={
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="hidden flex-wrap items-center gap-1 rounded-full border border-border-subtle bg-surface p-0.5 sm:inline-flex"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={[
                    "relative rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    isSelected
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  ].join(" ")}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-border-strong bg-surface-elevated"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        }
      />

      {/* Mobile category filter */}
      <div className="flex flex-wrap gap-1.5 px-5 pt-4 sm:hidden">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={[
                "rounded-full border px-2.5 py-1 text-xs",
                isSelected
                  ? "border-border-strong bg-surface-elevated text-foreground"
                  : "border-border-subtle bg-surface text-muted",
              ].join(" ")}
            >
              {category}
            </button>
          );
        })}
      </div>

      <motion.div layout className="space-y-4 px-5 py-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                data-cursor="project"
                onClick={() => setActiveProject(project)}
                className="rounded-xl p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                      <span
                        aria-hidden="true"
                        className={[
                          "h-1.5 w-1.5 rounded-full",
                          project.liveUrl ? "bg-emerald-400" : "bg-accent",
                        ].join(" ")}
                      />
                      {project.statusLabel}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {project.year}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] text-accent-cyan">
                    {project.metrics}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-accent-cyan">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {project.impactSummary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3">
                  <div className="flex items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-foreground"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent-cyan/60 hover:text-accent-cyan"
                  >
                    <BookOpen className="h-3 w-3" />
                    <span>Case Study</span>
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
