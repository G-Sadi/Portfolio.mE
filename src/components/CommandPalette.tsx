"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Copy,
  FileText,
  Hash,
  Search,
  SunMoon,
  X,
} from "lucide-react";
import { buildAgentProfileMarkdown, portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

interface CommandItem {
  id: string;
  group: "Sections" | "Case Studies" | "Actions";
  label: string;
  hint: string;
  icon: "hash" | "project" | "copy" | "bot" | "theme" | "resume" | "github" | "linkedin" | "youtube";
  onSelect: () => void;
}

export function CommandPalette() {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, [open]);

  useEffect(() => {
    if (!toastText) return;
    const timer = window.setTimeout(() => setToastText(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastText]);

  const allItems = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = portfolioData.onThisPageLinks.map(
      (section) => ({
        id: `section-${section.id}`,
        group: "Sections",
        label: section.label,
        hint: `#${section.id}`,
        icon: "hash",
        onSelect: () => {
          setOpen(false);
          document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
        },
      })
    );

    const projectItems: CommandItem[] = portfolioData.projects.map(
      (project) => ({
        id: `project-${project.id}`,
        group: "Case Studies",
        label: project.title,
        hint: project.category,
        icon: "project",
        onSelect: () => {
          setOpen(false);
          window.dispatchEvent(
            new CustomEvent("open-project-case-study", {
              detail: { id: project.id },
            })
          );
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        },
      })
    );

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-agents",
        group: "Actions",
        label: "Copy profile for AI agents",
        hint: "Markdown",
        icon: "bot",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(buildAgentProfileMarkdown());
            setToastText("Copied agent-ready Markdown profile");
          } catch {
            setToastText("Clipboard unavailable");
          }
          setOpen(false);
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: `Copy email (${portfolioData.site.email})`,
        hint: "Clipboard",
        icon: "copy",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.site.email);
            setToastText(`Copied ${portfolioData.site.email}`);
          } catch {
            setToastText("Clipboard unavailable");
          }
          setOpen(false);
        },
      },
      {
        id: "action-toggle-theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        hint: "Shortcut: T",
        icon: "theme",
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setOpen(false);
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Open Resume PDF",
        hint: "New tab",
        icon: "resume",
        onSelect: () => {
          window.open(portfolioData.site.resumeUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: `@${portfolioData.site.githubUsername}`,
        icon: "github",
        onSelect: () => {
          window.open(portfolioData.site.socials.github, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      ...(portfolioData.site.socials.linkedin &&
      !portfolioData.site.socials.linkedin.includes("EDIT_HERE")
        ? [
            {
              id: "action-linkedin",
              group: "Actions" as const,
              label: "Open LinkedIn Profile",
              hint: "External",
              icon: "linkedin" as const,
              onSelect: () => {
                window.open(
                  portfolioData.site.socials.linkedin,
                  "_blank",
                  "noopener,noreferrer"
                );
                setOpen(false);
              },
            },
          ]
        : []),
      ...(portfolioData.site.socials.youtube
        ? [
            {
              id: "action-youtube",
              group: "Actions" as const,
              label: "Open YouTube Channel",
              hint: "@team-spectra_2026",
              icon: "youtube" as const,
              onSelect: () => {
                window.open(
                  portfolioData.site.socials.youtube,
                  "_blank",
                  "noopener,noreferrer"
                );
                setOpen(false);
              },
            },
          ]
        : []),
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [resolvedTheme, setTheme]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const safeIndex =
    filteredItems.length === 0
      ? 0
      : Math.min(selectedIndex, filteredItems.length - 1);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setSelectedIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      filteredItems[safeIndex]?.onSelect();
    }
  };

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "hash":
        return <Hash className="h-3.5 w-3.5 text-muted" />;
      case "project":
        return <BookOpen className="h-3.5 w-3.5 text-accent-cyan" />;
      case "copy":
        return <Copy className="h-3.5 w-3.5 text-muted" />;
      case "bot":
        return <Bot className="h-3.5 w-3.5 text-accent" />;
      case "theme":
        return <SunMoon className="h-3.5 w-3.5 text-muted" />;
      case "resume":
        return <FileText className="h-3.5 w-3.5 text-emerald-400" />;
      case "github":
        return <GithubIcon className="h-3.5 w-3.5 text-muted" />;
      case "linkedin":
        return <LinkedinIcon className="h-3.5 w-3.5 text-muted" />;
      case "youtube":
        return <YoutubeIcon className="h-3.5 w-3.5 text-muted" />;
    }
  };

  return (
    <>
      {/* Floating Bottom-Center Search Pill matching avesh.tech */}
      <div className="fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-40 mx-auto w-fit">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Search"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong bg-canvas/90 px-5 text-sm font-medium text-foreground shadow-lg backdrop-blur-md transition-transform hover:bg-surface-elevated active:scale-95 md:hidden"
        >
          <Search className="size-4" />
          <span>Search</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Search (Ctrl + K)"
          aria-keyshortcuts="Control+K Meta+K"
          className="hidden h-10 items-center justify-center gap-2 rounded-full border border-border-strong bg-canvas/90 px-4 text-sm font-medium whitespace-nowrap text-foreground shadow-lg backdrop-blur-md transition-colors hover:bg-surface-elevated md:inline-flex"
        >
          <Search className="size-4 text-muted" />
          <kbd className="rounded-sm bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-muted">
            Ctrl
          </kbd>
          <kbd className="rounded-sm bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-muted">
            K
          </kbd>
        </button>
      </div>

      {/* Command Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-muted" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to section, project case study, or action..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="rounded-md p-1 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[54vh] overflow-y-auto p-2">
                {filteredItems.length === 0 ? (
                  <p className="px-4 py-8 text-center font-mono text-xs text-muted">
                    No matching sections, projects, or actions found.
                  </p>
                ) : (
                  <ul className="space-y-0.5">
                    {filteredItems.map((item, idx) => {
                      const isSelected = idx === safeIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setSelectedIndex(idx)}
                            onClick={item.onSelect}
                            className={[
                              "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors",
                              isSelected
                                ? "bg-surface-elevated text-foreground"
                                : "text-muted hover:text-foreground",
                            ].join(" ")}
                          >
                            <span className="flex items-center gap-3">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-subtle bg-canvas/60">
                                {renderIcon(item.icon)}
                              </span>
                              <span>
                                <span className="block font-medium text-foreground">
                                  {item.label}
                                </span>
                                <span className="font-mono text-[10px] text-muted">
                                  {item.group}
                                </span>
                              </span>
                            </span>

                            <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                              <span>{item.hint}</span>
                              {isSelected && (
                                <ArrowUpRight className="h-3.5 w-3.5 text-accent-cyan" />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle bg-surface-elevated/60 px-4 py-2.5 font-mono text-[11px] text-muted">
                <span>↑↓ navigate · ↵ select</span>
                <span>Esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed right-5 bottom-20 z-50 flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2.5 shadow-xl backdrop-blur-xl"
          >
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-mono text-xs text-foreground">
              {toastText}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
