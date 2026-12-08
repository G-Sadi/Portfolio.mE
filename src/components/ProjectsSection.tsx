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

  // Allow Command Palette (Ctrl/Cmd+K) to open a project Case Study modal directly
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
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      {/* Section Header & Category Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            Selected Engineering Work
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Projects
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border-subtle bg-surface p-1"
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
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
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
      </motion.div>

      {/* Project Cards Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                data-cursor="project"
                onClick={() => setActiveProject(project)}
                className="flex h-full flex-col justify-between p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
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
                        <span className="font-mono text-[11px] text-accent-cyan">
                          {project.category}
                        </span>
                      </div>

                      <span className="font-mono text-[11px] text-muted">
                        {project.metrics}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.impactSummary}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-surface-elevated/80 px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                    <div className="flex items-center gap-3">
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-3 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <BookOpen className="h-3 w-3" />
                      <span>Case Study</span>
                    </button>
                  </div>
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
