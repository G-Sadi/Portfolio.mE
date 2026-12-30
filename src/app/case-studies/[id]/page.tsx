import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NightWatchDemo } from "@/components/NightWatchDemo";
import { SkillBrandIcon } from "@/components/SkillIcons";
import { portfolioData } from "@/data/portfolio";

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);
  if (!project) return { title: "Case Study" };
  return {
    title: `${project.title} — Case Study | ${portfolioData.site.brandWordmark}`,
    description: project.impactSummary,
  };
}

const TOC_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "short-version", label: "The short version" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Design decisions" },
  { id: "tradeoffs", label: "Trade-offs" },
  { id: "outcome", label: "Outcome" },
];

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const { caseStudy } = project;

  return (
    <div className="min-h-screen">
      <div className="relative mx-auto w-full max-w-[715px] px-2 md:px-0">
        {/* Architectural Left & Right Gutter Rails */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 -left-2 z-0 w-2 border-r border-neutral-200 md:-left-6 md:w-6 dark:border-neutral-800 dark:opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -right-2 bottom-0 z-0 w-2 border-l border-neutral-200 md:-right-6 md:w-6 dark:border-neutral-800 dark:opacity-60"
        />

        {/* Right-hand ON THIS PAGE Rail (Desktop) */}
        <aside
          aria-label="On this page"
          className="fixed top-28 right-6 z-30 hidden w-44 xl:block 2xl:right-[calc(50%-357.5px-220px)]"
        >
          <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
            On this page
          </p>
          <nav className="flex flex-col border-l border-border-subtle">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border-l-2 border-transparent py-1.5 pl-3 text-xs text-muted transition-colors hover:border-accent-cyan hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="relative z-10">
          <Navbar />

          <main className="px-5 py-8">
            {/* Back Link */}
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent-cyan"
            >
              <ArrowLeft className="size-3.5" />
              <span>All projects</span>
            </Link>

            {/* Title & Summary */}
            <section id="overview" className="mt-6 scroll-mt-20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {project.title}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  {project.metrics}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.impactSummary}
              </p>

              {/* Tech Stack + Actions Row */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-border-subtle py-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[10px] tracking-wider text-muted uppercase">
                    Stack
                  </span>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface-elevated px-2 py-1 text-[11px] font-medium text-foreground"
                    >
                      <SkillBrandIcon name={tech} />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.liveUrl &&
                    (project.liveUrl.startsWith("/") ? (
                      <a
                        href="#demo"
                        className="inline-flex items-center gap-1 rounded-md bg-accent-cyan px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-opacity hover:opacity-90"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    ) : (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-accent-cyan px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-opacity hover:opacity-90"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    ))}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent-cyan/50"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>Repository</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>

              {/* Metadata Table */}
              <dl className="mt-5 divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface text-xs sm:text-[13px]">
                <div className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[120px_1fr]">
                  <dt className="font-mono text-muted">Role</dt>
                  <dd className="text-foreground">
                    {caseStudy.role || "Full-Stack Design & Implementation"}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[120px_1fr]">
                  <dt className="font-mono text-muted">Stack</dt>
                  <dd className="text-foreground">{project.techStack.join(", ")}</dd>
                </div>
                {caseStudy.scope && (
                  <div className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[120px_1fr]">
                    <dt className="font-mono text-muted">Scope</dt>
                    <dd className="text-foreground">{caseStudy.scope}</dd>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[120px_1fr]">
                  <dt className="font-mono text-muted">Repository</dt>
                  <dd>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-accent-cyan underline-offset-4 hover:underline"
                    >
                      {project.githubUrl.replace("https://", "")}
                    </a>
                  </dd>
                </div>
                {project.liveUrl && (
                  <div className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[120px_1fr]">
                    <dt className="font-mono text-muted">Live demo</dt>
                    <dd>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-accent-cyan underline-offset-4 hover:underline"
                      >
                        {project.liveUrl.replace("https://", "")}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            {/* Interactive Live API Demo for Night Watch */}
            {project.id === "night-watch" && (
              <section id="demo" className="mt-9 scroll-mt-20">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Live Fraud Detection API Demo
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Test the <code className="font-mono text-xs text-accent-cyan">POST /decide</code>{" "}
                  fraud detection pipeline interactively across normal debits, velocity-spike holds, and strict integer boundary rejections.
                </p>
                <NightWatchDemo />
              </section>
            )}

            {/* The Short Version */}
            <section id="short-version" className="mt-9 scroll-mt-20">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                The short version
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {caseStudy.shortVersion || caseStudy.problem}
              </p>
              <div className="mt-4 rounded-xl border border-accent-cyan/25 bg-accent-cyan/5 p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent-cyan uppercase">
                  Core Problem
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                  {caseStudy.problem}
                </p>
              </div>
            </section>

            {/* Architecture */}
            <section id="architecture" className="mt-9 scroll-mt-20">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Architecture
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {caseStudy.architecture}
              </p>

              {caseStudy.architectureSteps && (
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {caseStudy.architectureSteps.map((step, index) => (
                    <div
                      key={step.label}
                      className="rounded-xl border border-border-subtle bg-surface p-3.5 transition-colors hover:border-accent-cyan/40"
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-flex size-5 items-center justify-center rounded-full bg-accent-cyan/15 font-mono text-[10px] font-bold text-accent-cyan">
                          {index + 1}
                        </span>
                        <h3 className="font-mono text-xs font-semibold text-foreground">
                          {step.label}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Design Decisions */}
            <section id="decisions" className="mt-9 scroll-mt-20">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Design decisions
              </h2>
              <ul className="mt-3 space-y-2.5">
                {caseStudy.decisions.map((decision, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-border-subtle bg-surface/60 p-3 text-sm leading-relaxed text-foreground/90"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-cyan" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Trade-offs & Verification */}
            {(caseStudy.tradeoffs || caseStudy.verification) && (
              <section id="tradeoffs" className="mt-9 scroll-mt-20">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Trade-offs &amp; verification
                </h2>
                <div className="mt-3 space-y-2.5">
                  {caseStudy.tradeoffs?.map((item, idx) => (
                    <p
                      key={idx}
                      className="rounded-lg border border-border-subtle bg-surface p-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="font-mono text-xs font-semibold text-accent-cyan">
                        Trade-off ·{" "}
                      </span>
                      {item}
                    </p>
                  ))}
                  {caseStudy.verification?.map((item, idx) => (
                    <p
                      key={idx}
                      className="rounded-lg border border-border-subtle bg-surface p-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="font-mono text-xs font-semibold text-emerald-500">
                        Verified ·{" "}
                      </span>
                      {item}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Outcome */}
            <section id="outcome" className="mt-9 scroll-mt-20">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Outcome
              </h2>
              <div className="mt-3 rounded-xl border border-accent-cyan/30 bg-surface p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  {caseStudy.outcome}
                </p>
              </div>
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
