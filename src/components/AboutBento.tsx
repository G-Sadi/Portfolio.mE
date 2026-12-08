"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";

export function AboutBento() {
  const { about } = portfolioData;

  return (
    <section id="about" className="scroll-mt-16">
      <StripedBand />
      <SectionHeader id="about" title="About" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4 px-5 py-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300"
      >
        {about.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </motion.div>
    </section>
  );
}
