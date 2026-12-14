import { AboutBento } from "@/components/AboutBento";
import { AchievementsEducation } from "@/components/AchievementsEducation";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { ContributionsSection } from "@/components/ContributionsSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { GlobalReachSection } from "@/components/GlobalReachSection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OnThisPageRail } from "@/components/OnThisPageRail";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsMatrix } from "@/components/SkillsMatrix";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <div className="relative mx-auto w-full max-w-[715px] px-2 md:px-0">
        {/* Architectural Left & Right Gutter Rails matching avesh.tech */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 -left-2 z-0 w-2 border-r border-neutral-200 md:-left-6 md:w-6 dark:border-neutral-800 dark:opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -right-2 bottom-0 z-0 w-2 border-l border-neutral-200 md:-right-6 md:w-6 dark:border-neutral-800 dark:opacity-60"
        />

        <div className="relative z-10">
          <Navbar />
          <CommandPalette />
          <OnThisPageRail />

          <main className="min-h-screen">
            <Hero />
            <AboutBento />
            <ExperienceTimeline />
            <ProjectsSection />
            <SkillsMatrix />
            <ContributionsSection />
            <AchievementsEducation />
            <GlobalReachSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
