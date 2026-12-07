export type ProjectCategory = "All" | "Full-Stack" | "AI / Systems" | "Open Source";

export type SkillCategoryKey =
  | "Languages"
  | "Frontend"
  | "Backend & APIs"
  | "Databases & Cloud/DevOps";

export type TimelineKind = "education" | "experience" | "achievement";

export interface SiteConfig {
  /** Brand monogram shown in the navbar and footer */
  monogram: string;
  /** Full display name */
  name: string;
  /** Short role/headline used in SEO titles and footer */
  role: string;
  /** Canonical base URL (falls back to NEXT_PUBLIC_SITE_URL) */
  url: string;
  /** Short meta description for search engines & social previews */
  description: string;
  /** SEO keywords */
  keywords: string[];
  /** Path or external URL to downloadable resume PDF */
  resumeUrl: string;
  /** Primary contact email */
  email: string;
  /** Social handles and profile URLs */
  socials: {
    github: string;
    linkedin: string;
    x?: string;
  };
}

export interface HeroTerminalTab {
  id: string;
  filename: string;
  language: string;
  lines: Array<{
    key?: string;
    value: string;
    accent?: "indigo" | "cyan" | "emerald" | "muted";
  }>;
}

export interface HeroData {
  availabilityText: string;
  isAvailable: boolean;
  eyebrow: string;
  headlineStart: string;
  headlineAccent: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  terminalTitle: string;
  terminalTabs: HeroTerminalTab[];
}

export interface BentoHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
  badge?: string;
  icon: "layers" | "cpu" | "terminal" | "globe";
}

export interface AboutData {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights: BentoHighlight[];
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  decisions: string[];
  outcome: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  impactSummary: string;
  techStack: string[];
  metrics: string;
  year: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface SkillItem {
  name: string;
  tag: string;
}

export interface SkillCategory {
  category: SkillCategoryKey;
  subtitle: string;
  icon: "code" | "layout" | "server" | "cloud";
  items: SkillItem[];
}

export interface TimelineItem {
  id: string;
  kind: TimelineKind;
  period: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ContactData {
  eyebrow: string;
  title: string;
  description: string;
  responseSla: string;
}

export interface PortfolioData {
  site: SiteConfig;
  navLinks: Array<{ id: string; label: string }>;
  hero: HeroData;
  about: AboutData;
  projects: ProjectItem[];
  skills: SkillCategory[];
  timeline: TimelineItem[];
  contact: ContactData;
}

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA
 * ----------------------------------------------------------------------------
 * Search for `[EDIT_HERE]` to personalize every field in ~2 minutes without
 * touching any UI component files.
 * ============================================================================
 */
export const portfolioData: PortfolioData = {
  site: {
    monogram: "AR", // [EDIT_HERE] Your 2-letter monogram
    name: "Aarav Rahman", // [EDIT_HERE] Your full name
    role: "Computer Science & Engineering Student · Full-Stack & Systems", // [EDIT_HERE]
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://aarav-portfolio.vercel.app", // [EDIT_HERE]
    description:
      "Portfolio of [EDIT_HERE: Aarav Rahman], a Computer Science & Engineering student building low-latency web systems, distributed backends, and developer tooling.",
    keywords: [
      "Computer Science Portfolio",
      "Software Engineer",
      "Full-Stack Developer",
      "Next.js",
      "TypeScript",
      "Systems Engineering",
    ],
    resumeUrl: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/resume.pdf`, // [EDIT_HERE] Place your PDF at public/resume.pdf or set an external link
    email: "aarav.rahman@example.edu", // [EDIT_HERE] Your primary contact email
    socials: {
      github: "https://github.com/EDIT_HERE_username", // [EDIT_HERE]
      linkedin: "https://linkedin.com/in/EDIT_HERE_username", // [EDIT_HERE]
      x: "https://x.com/EDIT_HERE_username", // [EDIT_HERE]
    },
  },

  navLinks: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    availabilityText: "Open to Software Engineering Roles & 2026 Internships", // [EDIT_HERE]
    isAvailable: true,
    eyebrow: "B.Sc. Computer Science & Engineering · Class of 2027", // [EDIT_HERE]
    headlineStart: "Engineering resilient systems &",
    headlineAccent: "high-craft web software.",
    subheadline:
      "[EDIT_HERE] I'm a Computer Science & Engineering undergraduate focused on distributed backends, type-safe full-stack products, and tactile developer interfaces.",
    primaryCtaLabel: "View Projects",
    secondaryCtaLabel: "Download Resume",
    terminalTitle: "engineer@portfolio: ~",
    terminalTabs: [
      {
        id: "whoami",
        filename: "whoami.ts",
        language: "TypeScript",
        lines: [
          { key: "name", value: '"[EDIT_HERE] Aarav Rahman"', accent: "cyan" },
          { key: "degree", value: '"B.Sc. Computer Science & Engineering"', accent: "indigo" },
          { key: "focus", value: '["Systems", "Full-Stack", "Applied AI"]', accent: "emerald" },
          { key: "location", value: '"[EDIT_HERE] Dhaka / Remote"', accent: "muted" },
          { key: "status", value: '"Open to SWE Internships & New Grad"', accent: "emerald" },
        ],
      },
      {
        id: "stack",
        filename: "stack.json",
        language: "JSON",
        lines: [
          { key: "languages", value: '["TypeScript", "Go", "Python", "C++"]', accent: "cyan" },
          { key: "frontend", value: '["Next.js", "React", "Tailwind", "Motion"]', accent: "indigo" },
          { key: "backend", value: '["Node.js", "FastAPI", "gRPC", "PostgreSQL"]', accent: "emerald" },
          { key: "infra", value: '["Docker", "Redis", "Linux", "Vercel"]', accent: "muted" },
        ],
      },
      {
        id: "focus",
        filename: "focus.sh",
        language: "Shell",
        lines: [
          { value: "# Current engineering priorities", accent: "muted" },
          { value: "$ cargo bench --workspace distributed-kv", accent: "cyan" },
          { value: "→ p99 read latency: 1.8ms across 3 Raft nodes", accent: "emerald" },
          { value: "$ next build --strict", accent: "indigo" },
          { value: "→ Zero layout shift · 100 Lighthouse Perf", accent: "emerald" },
        ],
      },
    ],
  },

  about: {
    eyebrow: "About & Philosophy",
    title: "Systems thinking from kernel primitives to pixel precision.",
    paragraphs: [
      "[EDIT_HERE] I approach software engineering as a single continuous stack: strong data structures and predictable state management underneath, paired with calm, responsive interfaces on top.",
      "[EDIT_HERE] Whether I'm debugging query plans in PostgreSQL, implementing Raft consensus for a systems lab, or tuning 60fps spring physics in React, I optimize for clarity, measurable latency, and maintainability.",
    ],
    highlights: [
      {
        id: "shipped",
        label: "Shipped Systems",
        value: "14+ Projects", // [EDIT_HERE]
        detail: "Production web apps, CLI tools, and distributed labs open-sourced on GitHub.",
        badge: "Production",
        icon: "layers",
      },
      {
        id: "dsa",
        label: "Algorithms & DSA",
        value: "550+ Solved", // [EDIT_HERE]
        detail: "Consistent problem-solving across LeetCode & Codeforces (graphs, DP, trees).",
        badge: "Top 12%",
        icon: "cpu",
      },
      {
        id: "focus",
        label: "Core Focus",
        value: "Full-Stack & Systems", // [EDIT_HERE]
        detail: "Next.js App Router, Go/Node microservices, and high-throughput APIs.",
        badge: "Architecture",
        icon: "terminal",
      },
      {
        id: "location",
        label: "Location & Timezone",
        value: "UTC+6 · Remote Ready", // [EDIT_HERE]
        detail: "Flexible overlap for US, EU, and APAC engineering teams.",
        badge: "Available",
        icon: "globe",
      },
    ],
  },

  projects: [
    {
      id: "pulse-telemetry",
      title: "PulseTrace — Edge Telemetry Engine",
      category: "AI / Systems",
      impactSummary:
        "Sub-second distributed log & trace ingestion pipeline processing 25k events/sec with anomaly clustering.",
      techStack: ["Go", "ClickHouse", "Next.js", "TypeScript", "Redis Streams"],
      metrics: "25k events/sec · <12ms p95 query",
      year: "2026",
      githubUrl: "https://github.com/EDIT_HERE_username/pulsetrace", // [EDIT_HERE]
      liveUrl: "https://pulsetrace-demo.vercel.app", // [EDIT_HERE]
      featured: true,
      caseStudy: {
        problem:
          "[EDIT_HERE] Student-run services lacked an affordable, low-overhead way to correlate HTTP request traces with runtime anomalies without drowning in noisy raw logs.",
        architecture:
          "Built a lightweight Go ingestion collector buffering OpenTelemetry spans into Redis Streams, batch-flushing columnar partitions into ClickHouse, and streaming live aggregations to a Next.js dashboard via Server-Sent Events.",
        decisions: [
          "Replaced synchronous JSON-per-row inserts with 50ms micro-batched Go worker pools, cutting ClickHouse write amplification by 14x.",
          "Implemented rolling z-score + cosine similarity clustering on error signatures to group cascading failures into single incidents.",
          "Used virtualized canvas sparklines in the dashboard so rendering 10k trace spans stays locked at 60fps.",
        ],
        outcome:
          "Sustained 25,000 ingested spans/sec on a single 2-vCPU instance with median dashboard query times under 12ms.",
      },
    },
    {
      id: "verve-collab",
      title: "Verve — Local-First Collaborative Docs",
      category: "Full-Stack",
      impactSummary:
        "CRDT-backed real-time markdown & diagram workspace with instant offline edits and zero merge conflicts.",
      techStack: ["TypeScript", "Next.js", "Yjs", "WebSockets", "PostgreSQL"],
      metrics: "0ms local input lag · E2E synced",
      year: "2025",
      githubUrl: "https://github.com/EDIT_HERE_username/verve-docs", // [EDIT_HERE]
      liveUrl: "https://verve-docs.vercel.app", // [EDIT_HERE]
      featured: true,
      caseStudy: {
        problem:
          "[EDIT_HERE] Standard cloud editors stall on flaky campus Wi-Fi and drop edits when multiple teammates refactor shared technical specs simultaneously.",
        architecture:
          "Paired IndexedDB local persistence with Yjs CRDT state vectors synchronized over a stateless WebSocket relay and compacted periodically into PostgreSQL snapshots.",
        decisions: [
          "Adopted binary delta encoding over WebSockets instead of full-document JSON diffs, shrinking average sync payloads by 88%.",
          "Added optimistic cursor presence awareness decoupled from React component state via shared mutable refs.",
          "Implemented deterministic snapshot compaction triggers every 200 updates to keep cold room joins under 90ms.",
        ],
        outcome:
          "Adopted by 120+ classmates for hackathon specs and lab reports with zero reported data loss across offline/online transitions.",
      },
    },
    {
      id: "raft-kv",
      title: "KvRaft — Fault-Tolerant Key-Value Store",
      category: "Open Source",
      impactSummary:
        "Clean-room Go implementation of the Raft consensus algorithm with log compaction and Chaos testing.",
      techStack: ["Go", "gRPC", "Protobuf", "Docker", "GitHub Actions"],
      metrics: "Passes 100% Jepsen-style partition tests",
      year: "2025",
      githubUrl: "https://github.com/EDIT_HERE_username/kvraft-go", // [EDIT_HERE]
      featured: true,
      caseStudy: {
        problem:
          "[EDIT_HERE] Understanding distributed consensus theoretically differs sharply from handling split-brain elections, stale term RPCs, and crash recovery in real code.",
        architecture:
          "Designed a deterministic Raft state machine with separated network transport (gRPC), write-ahead log persistence, and automated fault-injection harnesses simulating packet drops and asymmetric partitions.",
        decisions: [
          "Isolated election and heartbeat timers behind a testable clock interface so CI runs deterministic failure scenarios in seconds.",
          "Implemented linearizable reads via ReadIndex heartbeats rather than full log appends, doubling read throughput.",
          "Added snapshot installation RPCs to cap WAL disk growth under continuous write load.",
        ],
        outcome:
          "Starred by 90+ developers on GitHub and used as a reference study repository for distributed systems coursework.",
      },
    },
    {
      id: "schedulr-ai",
      title: "Chronos — Academic Graph & Course Planner",
      category: "Full-Stack",
      impactSummary:
        "Constraint-solving prerequisite planner using topological DAG traversal and conflict-free timetable synthesis.",
      techStack: ["Next.js", "Python", "FastAPI", "Tailwind CSS", "PostgreSQL"],
      metrics: "1,400+ schedules generated · <40ms solve",
      year: "2024",
      githubUrl: "https://github.com/EDIT_HERE_username/chronos-planner", // [EDIT_HERE]
      liveUrl: "https://chronos-planner.vercel.app", // [EDIT_HERE]
      caseStudy: {
        problem:
          "[EDIT_HERE] Students manually cross-referencing PDF course catalogs and timetable sheets routinely hit hidden prerequisite cycles or lab time collisions during registration.",
        architecture:
          "Modeled department prerequisites as a weighted DAG in FastAPI with backtracking constraint pruning, exposed to an interactive React schedule matrix.",
        decisions: [
          "Pre-computed transitive prerequisite closures at ingest time so degree-audit checks run in O(1) lookup.",
          "Ranked valid schedules via tunable preference heuristics (minimal campus gaps, morning/afternoon bias).",
          "Built keyboard-navigable schedule comparisons so students can diff 3 candidate timetables side-by-side.",
        ],
        outcome:
          "Reduced semester course-planning time from hours to under two minutes during university registration week.",
      },
    },
  ],

  skills: [
    {
      category: "Languages",
      subtitle: "Strong typing, memory models & algorithmic problem solving",
      icon: "code",
      items: [
        { name: "TypeScript", tag: "Primary" },
        { name: "Go", tag: "Systems" },
        { name: "Python", tag: "ML / Scripts" },
        { name: "C / C++", tag: "DSA & OS" },
        { name: "SQL", tag: "Postgres" },
        { name: "Java", tag: "OOP" },
      ],
    },
    {
      category: "Frontend",
      subtitle: "Accessible interfaces, motion choreography & state design",
      icon: "layout",
      items: [
        { name: "Next.js (App Router)", tag: "SSR / RSC" },
        { name: "React 19", tag: "UI" },
        { name: "Tailwind CSS", tag: "Design Systems" },
        { name: "Framer Motion", tag: "60fps" },
        { name: "HTML5 & ARIA", tag: "A11y" },
        { name: "Vite", tag: "Tooling" },
      ],
    },
    {
      category: "Backend & APIs",
      subtitle: "Concurrent services, event streams & clean contracts",
      icon: "server",
      items: [
        { name: "Node.js", tag: "Runtime" },
        { name: "FastAPI", tag: "Python API" },
        { name: "REST & OpenAPI", tag: "Contracts" },
        { name: "gRPC & Protobuf", tag: "RPC" },
        { name: "WebSockets / SSE", tag: "Real-Time" },
        { name: "Auth (JWT / OAuth)", tag: "Security" },
      ],
    },
    {
      category: "Databases & Cloud/DevOps",
      subtitle: "Storage engines, containers & automated shipping",
      icon: "cloud",
      items: [
        { name: "PostgreSQL", tag: "Relational" },
        { name: "Redis", tag: "Cache / Streams" },
        { name: "Docker", tag: "Containers" },
        { name: "Git & GitHub Actions", tag: "CI/CD" },
        { name: "Vercel", tag: "Edge Deploy" },
        { name: "Linux / Bash", tag: "Sysadmin" },
      ],
    },
  ],

  timeline: [
    {
      id: "swe-intern",
      kind: "experience",
      period: "May 2026 — Aug 2026", // [EDIT_HERE]
      title: "Software Engineering Intern — Platform Team", // [EDIT_HERE]
      organization: "[EDIT_HERE] Acme Cloud Systems",
      location: "Remote",
      summary:
        "Built internal observability dashboards and optimized API gateway caching across customer-facing microservices.",
      highlights: [
        "Reduced p95 dashboard load latency by 42% by migrating heavy report queries to incremental server-side aggregations.",
        "Shipped automated GitHub Actions canary checks catching schema regressions prior to production deploys.",
      ],
    },
    {
      id: "hackathon-win",
      kind: "achievement",
      period: "Nov 2025", // [EDIT_HERE]
      title: "1st Place — National University Systems Hackathon", // [EDIT_HERE]
      organization: "[EDIT_HERE] HackCSE 2025 (180+ Teams)",
      location: "On-site",
      summary:
        "Architected and demoed PulseTrace, a real-time distributed telemetry collector, in 36 hours with a 3-engineer team.",
      highlights: [
        "Owned the Go ingestion daemon, Redis Stream pipeline, and live SSE anomaly visualization.",
        "Awarded Best Infrastructure & Developer Tooling overall.",
      ],
    },
    {
      id: "acm-lead",
      kind: "experience",
      period: "Sep 2024 — Present", // [EDIT_HERE]
      title: "Technical Lead — University Computing Society", // [EDIT_HERE]
      organization: "[EDIT_HERE] Department of CSE Developer Club",
      location: "Campus",
      summary:
        "Mentor junior undergraduates on full-stack architecture, Git workflows, and competitive programming fundamentals.",
      highlights: [
        "Led weekly systems & TypeScript workshops attended by 80+ students per semester.",
        "Maintained the club's open-source workshop starter templates and automated grading runners.",
      ],
    },
    {
      id: "cse-degree",
      kind: "education",
      period: "2023 — 2027 (Expected)", // [EDIT_HERE]
      title: "B.Sc. in Computer Science & Engineering", // [EDIT_HERE]
      organization: "[EDIT_HERE] University Name",
      location: "[EDIT_HERE] City, Country",
      summary:
        "Relevant coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Distributed Systems.",
      highlights: [
        "CGPA: [EDIT_HERE] 3.88 / 4.00 · Dean's Honors List.",
        "Undergraduate Teaching Assistant for Data Structures & Object-Oriented Programming.",
      ],
    },
  ],

  contact: {
    eyebrow: "Get in Touch",
    title: "Let's build something reliable.",
    description:
      "[EDIT_HERE] I'm actively looking for Software Engineering internships and impactful engineering collaborations. Drop a note directly or copy my email in one click.",
    responseSla: "Usually responds within 24 hours",
  },
};
