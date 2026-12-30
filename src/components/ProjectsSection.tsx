"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { ProjectModal } from "./ProjectModal";
import { ProjectPreview } from "./ProjectPreview";
import { SectionHeader, StripedBand } from "./SectionDivider";
import { SkillBrandIcon } from "./SkillIcons";
import { SpotlightCard } from "./SpotlightCard";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI / Systems",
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

      {/* Responsive 2-Column Project Cards matching reference */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-4 px-5 py-6 md:grid-cols-2"
      >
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
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                data-cursor="project"
                onClick={() => setActiveProject(project)}
                className="flex h-full flex-col rounded-xl p-4"
              >
                <div className="flex h-full flex-col">
                  {/* Top Miniature UI Preview */}
                  <ProjectPreview projectId={project.id} />

                  {/* Title + Live Dot */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent-cyan sm:text-[17px]">
                      {project.title}
                    </h3>

                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-emerald-500"
                      />
                      {project.statusLabel}
                    </span>
                  </div>

                  {/* Accent Subtitle */}
                  <p className="mt-0.5 font-mono text-xs font-medium text-accent-cyan">
                    {project.metrics}
                  </p>

                  {/* Summary */}
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {project.impactSummary}
                  </p>

                  {/* Tech Stack Pills with Brand Icons */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface-elevated/80 px-2 py-1 text-[11px] font-medium text-foreground"
                      >
                        <SkillBrandIcon name={tech} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Bottom 3-Button Action Bar */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                    {project.liveUrl &&
                      (project.liveUrl.startsWith("/") ? (
                        <Link
                          href={project.liveUrl}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-accent-cyan px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-zinc-950 transition-opacity hover:opacity-90"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-accent-cyan px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-zinc-950 transition-opacity hover:opacity-90"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ))}

                    <Link
                      href={`/case-studies/${project.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className={[
                        "inline-flex flex-1 items-center justify-center rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                        project.liveUrl
                          ? "border border-border-strong bg-surface-elevated text-foreground hover:border-accent-cyan/60 hover:text-accent-cyan"
                          : "bg-accent-cyan font-semibold text-zinc-950 hover:opacity-90",
                      ].join(" ")}
                    >
                      Case Study
                    </Link>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-foreground transition-colors hover:border-accent-cyan/50 hover:bg-surface"
                    >
                      <span>GitHub</span>
                      <GithubIcon className="size-3.5" />
                    </a>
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
