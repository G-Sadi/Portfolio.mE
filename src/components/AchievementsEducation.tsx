"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, X } from "lucide-react";
import { portfolioData, type AchievementItem } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";

export function AchievementsEducation() {
  const [activeCertificate, setActiveCertificate] =
    useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!activeCertificate) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCertificate(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCertificate]);

  return (
    <>
      {/* Achievements */}
      <section id="achievements" className="scroll-mt-16">
        <StripedBand />
        <SectionHeader id="achievements" title="Achievements" />

        <ul className="divide-y divide-border-subtle px-5 py-2">
          {portfolioData.achievements.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-medium text-foreground sm:text-[15px]">
                    {item.title}
                  </h3>
                  {item.badge && (
                    <span className="rounded-full border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-accent-cyan">
                      {item.badge}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.detail}
                </p>

                {(item.credentialId || item.certificateUrl) && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    {item.certificateUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => setActiveCertificate(item)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-accent-cyan/60 hover:text-accent-cyan"
                        >
                          <Award className="size-3.5 text-accent-cyan" />
                          <span>View Certificate</span>
                        </button>
                        <a
                          href={item.verifyUrl || item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent-cyan underline-offset-4 transition-opacity hover:underline"
                        >
                          <span>View Live Certificate</span>
                          <ArrowUpRight className="size-3" />
                        </a>
                      </>
                    )}

                    {item.credentialId && (
                      <span className="font-mono text-[11px] text-muted">
                        Credential ID: {item.credentialId}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <span className="shrink-0 font-mono text-xs text-muted tabular-nums sm:pt-0.5">
                {item.date}
              </span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-16">
        <StripedBand />
        <SectionHeader id="education" title="Education" />

        <ul className="divide-y divide-border-subtle px-5 py-2">
          {portfolioData.education.map((edu, idx) => (
            <motion.li
              key={edu.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline"
            >
              <div>
                <h3 className="text-sm font-medium text-foreground sm:text-base">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  {edu.degree} · {edu.gpa}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted tabular-nums sm:text-sm">
                {edu.period}
              </span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && activeCertificate.certificateUrl && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-surface p-4 shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 pb-3">
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="text-base font-semibold text-foreground sm:text-lg"
                  >
                    {activeCertificate.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {activeCertificate.issuer} · {activeCertificate.date}
                    {activeCertificate.credentialId
                      ? ` · ID: ${activeCertificate.credentialId}`
                      : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-border-subtle bg-black">
                <Image
                  src={activeCertificate.certificateUrl}
                  alt={activeCertificate.title}
                  width={1200}
                  height={850}
                  unoptimized
                  className="h-auto w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
