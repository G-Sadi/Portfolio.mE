export type ProjectCategory = "All" | "Full-Stack" | "AI / Systems" | "Open Source";

export interface SiteConfig {
  /** Single-letter emblem & brand wordmark shown in hero & navbar */
  initial: string;
  brandWordmark: string;
  /** Full display name */
  name: string;
  /** Short role/headline used in hero & SEO */
  role: string;
  /** Canonical base URL */
  url: string;
  /** Short meta description */
  description: string;
  /** SEO keywords */
  keywords: string[];
  /** Path or external URL to downloadable resume PDF */
  resumeUrl: string;
  /** Primary contact email */
  email: string;
  /** GitHub handle without @ */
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

export interface HeroData {
  greeting: string;
  onlineCount: number;
  statusTitle: string;
  isAvailable: boolean;
}

export interface AboutData {
  paragraphs: string[];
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
  caseStudy: ProjectCaseStudy;
}

export interface SkillItem {
  name: string;
  learning?: boolean;
}

export interface SkillGroup {
  number: string;
  category: string;
  items: SkillItem[];
}

export interface ContributionsData {
  totalLastYear: number;
  streakDays: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  date: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa: string;
}

export interface ContactData {
  reachTitle: string;
  scrolledTooFarTitle: string;
  scrolledTooFarSubtitle: string;
  responseSla: string;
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
 * CENTRALIZED PORTFOLIO DATA — SADI
 * ----------------------------------------------------------------------------
 * Search for `[EDIT_HERE]` to update any remaining custom details in ~2 mins.
 * ============================================================================
 */
export const portfolioData: PortfolioData = {
  site: {
    initial: "S",
    brandWordmark: "SADI",
    name: "Sadi",
    role: "CSE Undergraduate · Full-Stack & Systems Developer", // [EDIT_HERE]
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://g-sadi.github.io/Portfolio.mE",
    description:
      "Portfolio of Sadi (MBM Sadi), a Computer Science & Engineering student building resilient full-stack applications, distributed systems, and high-craft developer interfaces.",
    keywords: [
      "Sadi",
      "MBM Sadi",
      "Computer Science Portfolio",
      "Software Engineer",
      "Full-Stack Developer",
      "Next.js",
      "TypeScript",
    ],
    resumeUrl: `${basePath}/resume.pdf`, // [EDIT_HERE] Replace public/resume.pdf with your resume
    email: "monjirsadi2@gmail.com",
    githubUsername: "G-Sadi",
    socials: {
      github: "https://github.com/G-Sadi",
      linkedin: "https://linkedin.com/in/EDIT_HERE_username", // [EDIT_HERE]
      x: "https://x.com/EDIT_HERE_username", // [EDIT_HERE]
    },
    craftedIn: "Dhaka, Bangladesh", // [EDIT_HERE]
  },

  topNavLinks: [
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "stack", label: "Skills" },
    { id: "reach", label: "Reach" },
  ],

  onThisPageLinks: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "stack", label: "Skills" },
    { id: "contributions", label: "Contributions" },
    { id: "achievements", label: "Achievements" },
    { id: "education", label: "Education" },
    { id: "reach", label: "Reach" },
  ],

  hero: {
    greeting: "Hello, visitor",
    onlineCount: 1,
    statusTitle: "Open to Software Engineering Roles & 2026 Internships",
    isAvailable: true,
  },

  about: {
    paragraphs: [
      "I'm Sadi, a Computer Science & Engineering undergraduate focused on backend systems, full-stack web architecture, and clean developer interfaces. I enjoy turning product ideas into fast, reliable software—from schema design and API contracts to deployment.",
      "My core stack is TypeScript, Next.js, Node.js, PostgreSQL, and Go/Python. Whether I'm debugging query plans, building real-time collaborative workspaces, or tuning UI motion for zero layout shift, I prioritize clarity, measurable performance, and ownership after shipping.",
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
        "Delivered production full-stack features end to end: API design, PostgreSQL schema optimization, frontend dashboards, and automated testing.",
      expandedDetails: [
        "Reduced p95 API latency by 42% by adding composite database indexes, cursor pagination, and response caching.",
        "Optimized heavy dashboard endpoints under k6 load testing to eliminate traffic-spike bottlenecks.",
        "Shipped automated CI checks catching schema and contract regressions before production deployment.",
      ],
      techStack: ["TypeScript", "React.js", "Next.js", "Node.js", "PostgreSQL"],
    },
    {
      id: "tech-lead",
      role: "Technical Lead — CSE Computing Society", // [EDIT_HERE]
      company: "[EDIT_HERE] University Developer Club",
      employmentType: "Leadership, Campus",
      period: "Sep 2024 — Present", // [EDIT_HERE]
      duration: "15 months",
      location: "Campus",
      summary:
        "Mentored undergraduate developers on full-stack architecture, Git workflows, code reviews, and competitive programming.",
      expandedDetails: [
        "Led weekly hands-on TypeScript, React, and systems architecture workshops for 80+ CSE students.",
        "Built and maintained open-source starter templates and automated grading workflows.",
      ],
      techStack: ["TypeScript", "Next.js", "Docker", "GitHub Actions", "Linux"],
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
        "Conducted lab sessions and code debugging hours for Data Structures, Algorithms, and Object-Oriented Programming.",
      expandedDetails: [
        "Guided 120+ students through pointer debugging, graph traversal invariants, and algorithmic complexity analysis.",
        "Authored automated unit-test harnesses for programming assignments to catch edge-case failures early.",
      ],
      techStack: ["C++", "Java", "Python", "Algorithms"],
    },
  ],

  projects: [
    {
      id: "pulse-telemetry",
      title: "PulseTrace",
      statusLabel: "Live · Telemetry Engine",
      category: "AI / Systems",
      impactSummary:
        "Sub-second distributed log and trace ingestion pipeline processing 25k events/sec with automated anomaly clustering.",
      techStack: ["Go", "ClickHouse", "Next.js", "TypeScript", "Redis"],
      metrics: "25k events/sec · <12ms p95",
      year: "2026",
      githubUrl: "https://github.com/G-Sadi/pulsetrace", // [EDIT_HERE]
      liveUrl: "https://pulsetrace-demo.vercel.app", // [EDIT_HERE]
      caseStudy: {
        problem:
          "Student-run services lacked a low-overhead way to correlate HTTP traces with runtime anomalies without drowning in raw log noise.",
        architecture:
          "Go ingestion collector buffering OpenTelemetry spans into Redis Streams, batch-flushing columnar partitions into ClickHouse, and streaming live aggregations to Next.js via SSE.",
        decisions: [
          "Replaced synchronous per-row inserts with 50ms micro-batched Go worker pools, cutting write amplification by 14x.",
          "Implemented rolling z-score clustering on error signatures to group cascading failures into single incidents.",
          "Used virtualized sparklines so rendering 10k trace spans remains locked at 60fps.",
        ],
        outcome:
          "Sustained 25,000 spans/sec on a 2-vCPU node with median dashboard query times under 12ms.",
      },
    },
    {
      id: "verve-collab",
      title: "Verve Docs",
      statusLabel: "Live · Local-First Workspace",
      category: "Full-Stack",
      impactSummary:
        "CRDT-backed real-time markdown and technical diagram workspace with instant offline edits and zero merge conflicts.",
      techStack: ["TypeScript", "Next.js", "Yjs", "WebSockets", "PostgreSQL"],
      metrics: "0ms local lag · E2E synced",
      year: "2025",
      githubUrl: "https://github.com/G-Sadi/verve-docs", // [EDIT_HERE]
      liveUrl: "https://verve-docs.vercel.app", // [EDIT_HERE]
      caseStudy: {
        problem:
          "Standard cloud editors stall on unstable Wi-Fi and drop edits when multiple teammates refactor shared technical specs simultaneously.",
        architecture:
          "Paired IndexedDB local persistence with Yjs CRDT state vectors synchronized over a stateless WebSocket relay and compacted into PostgreSQL snapshots.",
        decisions: [
          "Adopted binary delta encoding over WebSockets instead of full JSON diffs, shrinking sync payloads by 88%.",
          "Decoupled cursor presence awareness from React state via shared mutable refs.",
          "Triggered deterministic snapshot compaction every 200 updates to keep cold room joins under 90ms.",
        ],
        outcome:
          "Used by 120+ peers for hackathon specs and lab reports with zero data loss across offline/online transitions.",
      },
    },
    {
      id: "raft-kv",
      title: "KvRaft",
      statusLabel: "OSS · Distributed Store",
      category: "Open Source",
      impactSummary:
        "Clean-room Go implementation of the Raft consensus algorithm with WAL log compaction and deterministic partition testing.",
      techStack: ["Go", "gRPC", "Protobuf", "Docker", "GitHub Actions"],
      metrics: "100% partition test pass",
      year: "2025",
      githubUrl: "https://github.com/G-Sadi/kvraft-go", // [EDIT_HERE]
      caseStudy: {
        problem:
          "Theoretical distributed consensus differs sharply from handling split-brain elections, stale term RPCs, and crash recovery in real code.",
        architecture:
          "Deterministic Raft state machine with separated gRPC transport, WAL persistence, and automated fault-injection harnesses simulating asymmetric partitions.",
        decisions: [
          "Isolated election and heartbeat timers behind a testable clock interface so CI runs deterministic failure scenarios in seconds.",
          "Implemented linearizable reads via ReadIndex heartbeats rather than full log appends, doubling read throughput.",
          "Added snapshot installation RPCs to cap WAL disk growth under continuous write load.",
        ],
        outcome:
          "Used as a reference distributed systems study implementation with automated CI chaos verification.",
      },
    },
    {
      id: "chronos-planner",
      title: "Chronos",
      statusLabel: "Live · Graph Planner",
      category: "Full-Stack",
      impactSummary:
        "Constraint-solving academic prerequisite planner using topological DAG traversal and conflict-free timetable synthesis.",
      techStack: ["Next.js", "Python", "FastAPI", "Tailwind CSS", "PostgreSQL"],
      metrics: "1,400+ schedules · <40ms",
      year: "2024",
      githubUrl: "https://github.com/G-Sadi/chronos-planner", // [EDIT_HERE]
      liveUrl: "https://chronos-planner.vercel.app", // [EDIT_HERE]
      caseStudy: {
        problem:
          "Students cross-referencing PDF course catalogs routinely hit hidden prerequisite cycles or lab schedule collisions during registration.",
        architecture:
          "Modeled department prerequisites as a weighted DAG in FastAPI with backtracking constraint pruning exposed to an interactive React matrix.",
        decisions: [
          "Pre-computed transitive prerequisite closures at ingest time so degree-audit checks run in O(1) lookup.",
          "Ranked valid schedules via tunable preference heuristics (minimal campus gaps, time-of-day bias).",
          "Built keyboard-navigable schedule comparisons for side-by-side timetable diffing.",
        ],
        outcome:
          "Reduced semester course-planning time from hours to under two minutes during registration week.",
      },
    },
  ],

  skills: [
    {
      number: "01",
      category: "Languages",
      items: [
        { name: "C" },
        { name: "C++" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Python" },
        { name: "Go" },
        { name: "SQL" },
      ],
    },
    {
      number: "02",
      category: "Frontend",
      items: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "Tailwind CSS" },
        { name: "Framer Motion" },
        { name: "HTML5" },
        { name: "CSS" },
      ],
    },
    {
      number: "03",
      category: "Backend & APIs",
      items: [
        { name: "Node.js" },
        { name: "FastAPI" },
        { name: "REST APIs" },
        { name: "gRPC" },
        { name: "WebSockets" },
        { name: "Webhooks" },
        { name: "Zod" },
      ],
    },
    {
      number: "04",
      category: "Data & Infra",
      items: [
        { name: "PostgreSQL" },
        { name: "Redis" },
        { name: "Supabase" },
        { name: "Vercel" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "Kafka", learning: true },
        { name: "Kubernetes", learning: true },
      ],
    },
    {
      number: "05",
      category: "Auth & Security",
      items: [
        { name: "JWT Authentication" },
        { name: "OAuth 2.0" },
        { name: "Role-Based Access" },
        { name: "Row-Level Security" },
        { name: "Session Management" },
      ],
    },
    {
      number: "06",
      category: "Scale, Testing & Tools",
      items: [
        { name: "Composite Indexing" },
        { name: "Cursor Pagination" },
        { name: "Rate Limiting" },
        { name: "k6 Load Testing" },
        { name: "Vitest" },
        { name: "Playwright" },
        { name: "Git & GitHub" },
      ],
    },
  ],

  contributions: {
    totalLastYear: 1248, // [EDIT_HERE]
    streakDays: 42, // [EDIT_HERE]
  },

  achievements: [
    {
      id: "hackcse-win",
      title: "1st Place — National University Systems Hackathon (180+ Teams)", // [EDIT_HERE]
      detail:
        "Architected and demoed PulseTrace, a real-time distributed telemetry collector in Go + ClickHouse, in 36 hours.",
      date: "Nov 2025",
    },
    {
      id: "icpc-finalist",
      title: "Top 10% Finalist — Inter-University Programming Contest", // [EDIT_HERE]
      detail:
        "Solved 7 algorithmic problems across graph theory, dynamic programming, and greedy scheduling under 5-hour constraints.",
      date: "Feb 2025",
    },
    {
      id: "deans-honors",
      title: "Dean's Honors List — Faculty of Engineering", // [EDIT_HERE]
      detail:
        "Recognized across consecutive semesters for top-tier academic performance in core CSE subjects.",
      date: "2024 — 2026",
    },
  ],

  education: [
    {
      id: "bsc-cse",
      institution: "[EDIT_HERE] University Name",
      degree: "B.Sc. in Computer Science & Engineering",
      period: "2023 – 2027", // [EDIT_HERE]
      gpa: "CGPA 3.88 / 4.0", // [EDIT_HERE]
    },
  ],

  contact: {
    reachTitle: "Reach",
    scrolledTooFarTitle: "Scrolled Too Far",
    scrolledTooFarSubtitle:
      "If you've read this far, you might be interested in working with me. Full-time roles, internships, freelance work, or just talking shop.",
    responseSla: "Usually responds within 24h",
  },

  quote: {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
};

/**
 * Generates a clean Markdown summary for the "Copy for agents" button.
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
    .map((ed) => `- **${ed.degree}**, ${ed.institution} (${ed.period} · ${ed.gpa})`)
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
    `## Projects`,
    projectBlock,
    ``,
    `## Skills`,
    skillBlock,
    ``,
    `## Education`,
    eduBlock,
  ].join("\n");
}
