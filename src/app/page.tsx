import { AboutBento } from "@/components/AboutBento";
import { AchievementsEducation } from "@/components/AchievementsEducation";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { ContributionsSection } from "@/components/ContributionsSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OnThisPageRail } from "@/components/OnThisPageRail";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsMatrix } from "@/components/SkillsMatrix";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <CommandPalette />
      <Navbar />

      <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:gap-12">
          <main className="min-w-0">
            <Hero />
            <AboutBento />
            <ExperienceTimeline />
            <ProjectsSection />
            <SkillsMatrix />
            <ContributionsSection />
            <AchievementsEducation />
            <ContactSection />
          </main>

          <OnThisPageRail />
        </div>
      </div>

      <Footer />
    </div>
  );
}
