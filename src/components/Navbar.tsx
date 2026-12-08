"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { FileText, Menu, Moon, Search, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeSection, setActiveSection] = useState<string>("experience");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = portfolioData.topNavLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0 && visibleEntries[0].target.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/80 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
        >
          {/* Left: Brand Monogram + Name */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors hover:text-accent"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-xs font-semibold text-foreground transition-colors group-hover:border-accent/50 group-hover:text-accent">
              {portfolioData.site.monogram}
            </span>
            <span className="hidden font-mono text-xs font-medium tracking-wider text-foreground uppercase sm:inline">
              {portfolioData.site.name}
            </span>
          </a>

          {/* Center: Top Navigation Links with layoutId indicator */}
          <div className="hidden items-center gap-1 md:flex">
            {portfolioData.topNavLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={[
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  ].join(" ")}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-border-strong bg-surface-elevated"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls: Search Ctrl+K, Resume CTA, Theme Toggle, Mobile Drawer */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search portfolio (Ctrl+K)"
              className="hidden items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded border border-border-strong bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted">
                Ctrl K
              </kbd>
            </button>

            <a
              href={portfolioData.site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-all hover:border-accent hover:bg-accent hover:text-white sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme (shortcut: T)"
              title="Toggle theme (T)"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )
              ) : (
                <span className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-20 rounded-2xl border border-border-strong bg-surface p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCommandPalette();
                }}
                className="mb-3 flex w-full items-center justify-between rounded-xl border border-border-subtle bg-surface-elevated/70 px-4 py-2.5 text-xs text-muted"
              >
                <span className="flex items-center gap-2">
                  <Search className="h-3.5 w-3.5" />
                  <span>Quick Search...</span>
                </span>
                <kbd className="font-mono text-[10px]">Ctrl K</kbd>
              </button>

              <div className="flex flex-col gap-1">
                {portfolioData.onThisPageLinks.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => {
                        setActiveSection(item.id);
                        setMobileOpen(false);
                      }}
                      className={[
                        "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-surface-elevated text-foreground"
                          : "text-muted hover:bg-surface-elevated/60 hover:text-foreground",
                      ].join(" ")}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-border-subtle pt-4">
                <a
                  href={portfolioData.site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-mono text-xs font-medium text-white transition-opacity hover:opacity-90"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
