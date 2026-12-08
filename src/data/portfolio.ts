export type ProjectCategory = "All" | "Full-Stack" | "AI / Systems" | "Open Source";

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
  /** GitHub handle without @ (used for Contributions section) */
  githubUsername: string;
  /** Social handles and profile URLs */
  socials: {
    github: string;
    linkedin: string;
    x?: string;
  };
  /** Location tag shown in footer */
  craftedIn: string;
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
  onlineBadgeText: string;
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

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  expandedDetails: string[];
  techStack: string[];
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
  statusLabel: string;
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
  learning?: boolean;
}

export interface SkillGroup {
  number: string;
  category: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ContributionsData {
  eyebrow: string;
  title: string;
  totalLastYear: number; // [EDIT_HERE] Update with your GitHub yearly contributions
  streakDays: number;
  note: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  date: string;
  badge: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpa: string;
  coursework: string[];
  highlights: string[];
}

export interface ReachRegion {
  id: string;
  label: string;
  timezone: string;
  overlapNote: string;
  /** SVG coordinates on 1000x480 Equirectangular map */
  x: number;
  y: number;
  status: "Primary" | "High Overlap" | "Async Ready";
}

export interface ContactData {
  eyebrow: string;
  title: string;
  description: string;
  scrolledTooFarTitle: string;
  scrolledTooFarSubtitle: string;
  responseSla: string;
  baseTimezone: string;
  regions: ReachRegion[];
}

export interface FooterQuote {
  text: string;
  author: string;
}

export interface PortfolioData {
  site: SiteConfig;
  topNavLinks: Array<{ id: string; label: string }>;
  onThisPageLinks: Array<{ id: string; label: string }>;
  hero: HeroData;
  about: AboutData;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  contributions: ContributionsData;
  achievements: AchievementItem[];
  education: EducationItem[];
  contact: ContactData;
  quote: FooterQuote;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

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
    resumeUrl: `${basePath}/resume.pdf`, // [EDIT_HERE] Place your PDF at public/resume.pdf or set an external URL
    email: "aarav.rahman@example.edu", // [EDIT_HERE] Your primary contact email
    githubUsername: "EDIT_HERE_username", // [EDIT_HERE] Your GitHub username (without @)
    socials: {
      github: "https://github.com/EDIT_HERE_username", // [EDIT_HERE]
      linkedin: "https://linkedin.com/in/EDIT_HERE_username", // [EDIT_HERE]
      x: "https://x.com/EDIT_HERE_username", // [EDIT_HERE]
    },
    craftedIn: "[EDIT_HERE] Dhaka, Bangladesh", // [EDIT_HERE]
  },

  topNavLinks: [
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "reach", label: "Reach" },
  ],

  onThisPageLinks: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contributions", label: "Contributions" },
    { id: "achievements", label: "Achievements" },
    { id: "education", label: "Education" },
    { id: "reach", label: "Global reach" },
  ],

  hero: {
    availabilityText: "Open to Software Engineering Roles & 2026 Internships", // [EDIT_HERE]
    onlineBadgeText: "1 online · UTC+6", // [EDIT_HERE]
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
      "[EDIT_HERE] I approach software engineering as a single continuous stack: strong data structures, clean schema design, and predictable state management underneath, paired with calm, responsive interfaces on top.",
      "[EDIT_HERE] Whether I'm tuning query plans in PostgreSQL, implementing Raft consensus for a systems lab, or crafting 60fps spring interactions in React, I optimize for clarity, measurable latency, and long-term maintainability.",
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

  experience: [
    {
      id: "swe-intern",
      role: "Software Engineering Intern", // [EDIT_HERE]
      company: "[EDIT_HERE] Acme Cloud Systems",
      employmentType: "Internship, Remote",
      period: "May 2026 — Aug 2026", // [EDIT_HERE]
      duration: "4 months",
      location: "Remote",
      summary:
        "Owned internal observability dashboards and optimized API gateway caching across customer-facing microservices.",
      expandedDetails: [
        "Reduced p95 dashboard query latency by 42% by migrating heavy report endpoints to incremental server-side aggregations and composite Postgres indexes.",
        "Implemented cursor-based pagination and response compression on high-traffic telemetry endpoints validated under k6 load testing.",
        "Shipped automated GitHub Actions canary checks catching schema drift and contract regressions prior to production deploys.",
      ],
      techStack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Redis", "k6"],
    },
    {
      id: "acm-lead",
      role: "Technical Lead — Computing Society", // [EDIT_HERE]
      company: "[EDIT_HERE] University CSE Developer Club",
      employmentType: "Leadership, Campus",
      period: "Sep 2024 — Present", // [EDIT_HERE]
      duration: "15 months",
      location: "Campus",
      summary:
        "Mentor junior undergraduates on full-stack architecture, Git workflows, code review standards, and algorithmic problem solving.",
      expandedDetails: [
        "Designed and led weekly systems & TypeScript workshops attended by 80+ students each semester.",
        "Maintained the society's open-source workshop starter templates, CI test suites, and automated grading runners.",
        "Coordinated 36-hour campus hackathon infrastructure including team judging portals and real-time submission tracking.",
      ],
      techStack: ["TypeScript", "React", "Docker", "GitHub Actions", "Linux"],
    },
    {
      id: "uta-cse",
      role: "Undergraduate Teaching Assistant", // [EDIT_HERE]
      company: "[EDIT_HERE] Department of Computer Science & Engineering",
      employmentType: "Part-time, On-site",
      period: "Jan 2025 — Dec 2025", // [EDIT_HERE]
      duration: "12 months",
      location: "Campus",
      summary:
        "Facilitated lab sections and office hours for Data Structures, Algorithms, and Object-Oriented Systems.",
      expandedDetails: [
        "Guided 120+ sophomores through debugging pointer memory leaks, recursion invariants, and graph traversal complexity.",
        "Authored unit-test harnesses for programming assignments to surface edge-case failures clearly.",
      ],
      techStack: ["C++", "Java", "Data Structures", "Algorithms"],
    },
  ],

  projects: [
    {
      id: "pulse-telemetry",
      title: "PulseTrace — Edge Telemetry Engine",
      statusLabel: "Live · Engine",
      category: "AI / Systems",
      impactSummary:
        "Sub-second distributed log & trace ingestion pipeline processing 25k events/sec with automated anomaly clustering.",
      techStack: ["Go", "ClickHouse", "Next.js", "TypeScript", "Redis Streams"],
      metrics: "25k events/sec · <12ms p95",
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
      statusLabel: "Live · Workspace",
      category: "Full-Stack",
      impactSummary:
        "CRDT-backed real-time markdown & architecture diagram workspace with instant offline edits and zero merge conflicts.",
      techStack: ["TypeScript", "Next.js", "Yjs", "WebSockets", "PostgreSQL"],
      metrics: "0ms local lag · E2E synced",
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
      statusLabel: "OSS · Distributed",
      category: "Open Source",
      impactSummary:
        "Clean-room Go implementation of the Raft consensus algorithm with WAL log compaction and deterministic Chaos partition tests.",
      techStack: ["Go", "gRPC", "Protobuf", "Docker", "GitHub Actions"],
      metrics: "100% partition test pass",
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
      statusLabel: "Live · Planner",
      category: "Full-Stack",
      impactSummary:
        "Constraint-solving prerequisite planner using topological DAG traversal and conflict-free timetable synthesis.",
      techStack: ["Next.js", "Python", "FastAPI", "Tailwind CSS", "PostgreSQL"],
      metrics: "1,400+ schedules · <40ms",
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
      number: "01",
      category: "Languages",
      subtitle: "Type-safe application code, systems primitives & algorithmic fluency",
      items: [
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Go" },
        { name: "Python" },
        { name: "C / C++" },
        { name: "SQL" },
        { name: "Java" },
      ],
    },
    {
      number: "02",
      category: "Frontend",
      subtitle: "Accessible component systems, motion choreography & state management",
      items: [
        { name: "Next.js (App Router)" },
        { name: "React 19" },
        { name: "Tailwind CSS" },
        { name: "Framer Motion" },
        { name: "Radix / ARIA" },
        { name: "HTML5 & CSS" },
        { name: "Vite" },
      ],
    },
    {
      number: "03",
      category: "Backend & APIs",
      subtitle: "Concurrent services, real-time streams & clean API contracts",
      items: [
        { name: "Node.js" },
        { name: "FastAPI" },
        { name: "REST & OpenAPI" },
        { name: "gRPC & Protobuf" },
        { name: "WebSockets & SSE" },
        { name: "Webhooks" },
        { name: "Zod Validation" },
      ],
    },
    {
      number: "04",
      category: "Data & Infra",
      subtitle: "Storage engines, caching layers & zero-config deployments",
      items: [
        { name: "PostgreSQL" },
        { name: "Redis" },
        { name: "ClickHouse" },
        { name: "Docker" },
        { name: "Vercel" },
        { name: "Linux / Bash" },
        { name: "Kafka", learning: true },
        { name: "Kubernetes", learning: true },
      ],
    },
    {
      number: "05",
      category: "Auth & Security",
      subtitle: "Session integrity, tenant isolation & hardened access control",
      items: [
        { name: "JWT & OAuth 2.0" },
        { name: "Role-Based Access (RBAC)" },
        { name: "Row-Level Security" },
        { name: "Session Management" },
        { name: "Rate Limiting" },
      ],
    },
    {
      number: "06",
      category: "Scale, Testing & Tooling",
      subtitle: "Load verification, query tuning & reproducible developer workflows",
      items: [
        { name: "Composite Indexing" },
        { name: "Cursor Pagination" },
        { name: "k6 Load Testing" },
        { name: "Vitest / Playwright" },
        { name: "Git & GitHub Actions" },
        { name: "ESLint & Strict TS" },
      ],
    },
  ],

  contributions: {
    eyebrow: "Open Source & Activity",
    title: "Contributions",
    totalLastYear: 1248, // [EDIT_HERE] Your GitHub contributions count in the last 12 months
    streakDays: 42, // [EDIT_HERE]
    note: "Consistent daily shipping across personal systems labs, university tooling, and open-source repositories.",
  },

  achievements: [
    {
      id: "hackcse-win",
      title: "1st Place — National University Systems Hackathon (180+ Teams)", // [EDIT_HERE]
      detail:
        "Built and demoed PulseTrace, a real-time distributed telemetry collector in Go + ClickHouse, within 36 hours.",
      date: "Nov 2025",
      badge: "1st Place",
    },
    {
      id: "icpc-regional",
      title: "Top 10% Finalist — Inter-University Programming Contest", // [EDIT_HERE]
      detail:
        "Solved 7 algorithmic problems across graph theory, dynamic programming, and greedy scheduling under 5-hour constraints.",
      date: "Feb 2025",
      badge: "Top 10%",
    },
    {
      id: "deans-list",
      title: "Dean's Honors List — Faculty of Engineering", // [EDIT_HERE]
      detail:
        "Recognized across consecutive academic semesters for maintaining top-tier standing in core CSE coursework.",
      date: "2024 — 2026",
      badge: "Honors",
    },
  ],

  education: [
    {
      id: "bsc-cse",
      institution: "[EDIT_HERE] University Name",
      degree: "B.Sc. in Computer Science & Engineering",
      period: "2023 — 2027 (Expected)", // [EDIT_HERE]
      location: "[EDIT_HERE] Dhaka, Bangladesh",
      gpa: "[EDIT_HERE] CGPA 3.88 / 4.00",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Database Management Systems",
        "Computer Networks",
        "Distributed Systems",
        "Software Engineering",
      ],
      highlights: [
        "Undergraduate Teaching Assistant for Data Structures & Object-Oriented Programming.",
        "Technical Lead at the Department of CSE Computing Society.",
      ],
    },
  ],

  contact: {
    eyebrow: "Global reach",
    title: "Collaborate across timezones.",
    description:
      "[EDIT_HERE] Based in UTC+6 with flexible engineering overlap across North America, Europe, and APAC. Available for Software Engineering internships, full-stack systems builds, and technical collaborations.",
    scrolledTooFarTitle: "Scrolled Too Far",
    scrolledTooFarSubtitle:
      "If you've read this far, you might be interested in working together — SWE internships, full-stack builds, or talking systems.",
    responseSla: "Usually responds within 24h",
    baseTimezone: "UTC+6 (Dhaka)", // [EDIT_HERE]
    regions: [
      {
        id: "na-east",
        label: "North America",
        timezone: "EST / PST",
        overlapNote: "Morning & evening sync overlap (UTC+6 ↔ US)",
        x: 245,
        y: 168,
        status: "High Overlap",
      },
      {
        id: "eu-west",
        label: "Europe & UK",
        timezone: "GMT / CET",
        overlapNote: "4–6 hrs direct daily working overlap",
        x: 505,
        y: 145,
        status: "High Overlap",
      },
      {
        id: "south-asia",
        label: "South Asia (Home Base)",
        timezone: "UTC+6",
        overlapNote: "Primary engineering hub · Full-day availability",
        x: 725,
        y: 220,
        status: "Primary",
      },
      {
        id: "apac",
        label: "APAC & Singapore",
        timezone: "SGT / JST",
        overlapNote: "Near-identical workday overlap (6–7 hrs)",
        x: 790,
        y: 255,
        status: "High Overlap",
      },
    ],
  },

  quote: {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
};

/**
 * Generates a clean, LLM/agent-friendly Markdown summary directly from
 * `portfolioData` so the "Copy for agents" Hero button always stays in sync.
 */
export function buildAgentProfileMarkdown(): string {
  const { site, about, experience, projects, skills, education } = portfolioData;

  const expBlock = experience
    .map(
      (e) =>
        `- **${e.role}** @ ${e.company} (${e.period} · ${e.employmentType}): ${e.summary}`
    )
    .join("\n");

  const projectBlock = projects
    .map(
      (p) =>
        `- **${p.title}** (${p.category} · ${p.metrics}): ${p.impactSummary} [${p.techStack.join(", ")}]`
    )
    .join("\n");

  const skillBlock = skills
    .map(
      (s) =>
        `- **${s.number} ${s.category}**: ${s.items.map((i) => i.name).join(", ")}`
    )
    .join("\n");

  const eduBlock = education
    .map(
      (ed) =>
        `- **${ed.degree}**, ${ed.institution} (${ed.period} · ${ed.gpa})`
    )
    .join("\n");

  return [
    `# ${site.name}`,
    `> ${site.role}`,
    ``,
    `- Email: ${site.email}`,
    `- GitHub: ${site.socials.github}`,
    `- LinkedIn: ${site.socials.linkedin}`,
    ``,
    `## About`,
    ...about.paragraphs,
    ``,
    `## Experience`,
    expBlock,
    ``,
    `## Selected Projects`,
    projectBlock,
    ``,
    `## Skills`,
    skillBlock,
    ``,
    `## Education`,
    eduBlock,
  ].join("\n");
}
