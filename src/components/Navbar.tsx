"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  return (
    <>
      <div className="sticky top-0 isolate z-50 bg-canvas pt-1">
        <header
          data-affix={scrolled ? "true" : "false"}
          className="relative m-auto mt-1 flex w-full items-center justify-between gap-2 px-4 py-1.5 transition-shadow duration-300 before:absolute before:top-0 before:left-1/2 before:z-[1] before:h-px before:w-screen before:-translate-x-1/2 before:bg-border-subtle before:content-[''] after:absolute after:bottom-0 after:left-1/2 after:z-[1] after:h-px after:w-screen after:-translate-x-1/2 after:bg-border-subtle after:content-[''] data-[affix=true]:shadow-[0_0_16px_0_rgba(0,0,0,0.08)] dark:data-[affix=true]:shadow-[0_0_16px_0_rgba(0,0,0,0.9)]"
        >
          <Link href="/#top" aria-label="Home" className="group inline-flex items-center gap-2">
            <h2 className="font-pixel text-2xl tracking-wide text-foreground uppercase transition-colors group-hover:text-accent-cyan">
              {portfolioData.site.brandWordmark}
            </h2>
          </Link>

          <div className="flex items-center gap-4">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-3.5 md:flex"
            >
              {portfolioData.topNavLinks.map((item) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  className="text-[15px] font-light text-foreground/90 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={portfolioData.site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] font-light text-foreground/90 underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Resume
              </a>
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-border-subtle md:block"
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme (shortcut: T)"
              title="Toggle theme (T)"
              className="relative inline-flex size-9 items-center justify-center rounded-md text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="size-[18px]" />
                ) : (
                  <Moon className="size-[18px]" />
                )
              ) : (
                <span className="size-[18px]" />
              )}
            </button>

            <div className="relative border-l border-border-subtle pl-3 md:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Menu"}
                aria-expanded={mobileOpen}
                className="relative inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface-elevated"
              >
                {mobileOpen ? (
                  <X className="size-[18px]" />
                ) : (
                  <Menu className="size-[18px]" />
                )}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-16 rounded-xl border border-border-strong bg-surface p-4 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {portfolioData.onThisPageLinks.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3.5 py-2.5 text-sm text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-3 border-t border-border-subtle pt-3">
                <a
                  href={portfolioData.site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
