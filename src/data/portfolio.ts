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
    youtube?: string;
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
  role?: string;
  scope?: string;
  shortVersion?: string;
  problem: string;
  architecture: string;
  architectureSteps?: Array<{ label: string; detail: string }>;
  decisions: string[];
  tradeoffs?: string[];
  verification?: string[];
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

export interface GlobalReachData {
  totalVisitors: number;
  visitorsByCountry: Record<string, number>;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  date: string;
  badge?: string;
  issuer?: string;
  credentialId?: string;
  certificateUrl?: string;
  verifyUrl?: string;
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
  globalReach: GlobalReachData;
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
    name: "Monjir Bin Morshed Sadi",
    role: "CSE Undergraduate (1st Year) · Web & Systems Learner",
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
      linkedin: "https://www.linkedin.com/in/mbm-s4di",
      youtube: "https://youtube.com/@team-spectra_2026",
      x: "https://x.com/EDIT_HERE_username", // [EDIT_HERE]
    },
    craftedIn: "Mymensingh, Bangladesh",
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
    { id: "global-reach", label: "Global reach" },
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
      "I'm Monjir Bin Morshed Sadi, a 1st-year, 1st-semester Computer Science & Engineering undergraduate at Mymensingh Engineering College (Session 2025–26). I'm building strong programming foundations in C and web fundamentals in HTML5 and CSS.",
      "I use Git and GitHub for version control and project shipping, and I'm actively learning Python, Node.js, Firebase, Vercel, and npm as I grow toward full-stack software engineering.",
    ],
  },

  experience: [
    {
      id: "hackathons-2026",
      role: "5× Hackathons — Full-Stack, AI & Systems Builder",
      company: "National & Global Hackathons",
      employmentType: "5 Hackathons Participated",
      period: "Oct 2026 — Dec 2026",
      duration: "5 Events",
      location: "Dhaka & Global",
      summary:
        "Designed, engineered, and shipped production-grade prototypes across 5 competitive hackathons spanning real-time fraud APIs, civic GIS scheduling, NASA Earth Observation 3D twins, and applied FinTech AI.",
      expandedDetails: [
        "Dec 2026 · Night Watch — Real-Time Fraud Engine Hackathon: Built a single-process FastAPI fraud decision service with integer-only ledger math, SHA-256 idempotency, and LLM-isolated typed JSON AST rules.",
        "Nov 2026 · Code Samurai 2026 — Smart City Hackathon: Engineered CivicGrid, combining Resource-Constrained Project Scheduling (RCPSP), Leaflet GIS corridors, and a Gemini AI planning copilot.",
        "Nov 14–15, 2026 · NASA Space Apps Challenge 2026 (Galactic Problem Solver): Built Field Shift with Team ASL_Spectra, a 60fps Three.js 3D agricultural digital twin fusing NASA SMAP, MODIS, and POWER telemetry.",
        "2026 · AetherMind AI Hackathon — BRAC University: Prototyped and pitched applied AI engineering solutions under rapid hackathon deadlines.",
        "Oct – Nov 2026 · FinBridge AI — FinTech Innovation Challenge: Built an AI-powered study-abroad financial advisory and analytics platform with React, TypeScript, Flask, and Google Gemini.",
      ],
      techStack: ["TypeScript", "Next.js", "React", "Python", "FastAPI", "Three.js", "Gemini AI"],
    },
    {
      id: "icpc-2026-preli",
      role: "ICPC 2026 Preliminary Contest — Competitive Programmer",
      company: "International Collegiate Programming Contest (ICPC)",
      employmentType: "Algorithmic Competition",
      period: "2026",
      duration: "Preliminary Round",
      location: "Bangladesh",
      summary:
        "Competed in the ICPC 2026 Preliminary Contest representing Mymensingh Engineering College, solving algorithmic and data-structure problems under strict timed team constraints.",
      expandedDetails: [
        "Collaborated under 5-hour contest pressure on graph traversal, dynamic programming, greedy optimization, and number-theory problem sets.",
        "Applied rigorous edge-case analysis, time/space complexity budgeting, and fast debugging in C and Python.",
      ],
      techStack: ["C", "Python", "Algorithms", "Data Structures"],
    },
    {
      id: "lfr-robotics-oct-2026",
      role: "Line Following Robot (LFR) — Embedded Systems Builder",
      company: "Hardware & Robotics Project",
      employmentType: "Embedded Systems",
      period: "Oct 2026",
      duration: "Hardware Build",
      location: "Mymensingh, Bangladesh",
      summary:
        "Designed, wired, and programmed an autonomous Line Following Robot (LFR) using C, IR sensor arrays, and motor-driver control loops for real-time track navigation.",
      expandedDetails: [
        "Calibrated multi-channel IR reflectance sensor thresholds for reliable high-contrast line detection across sharp turns and intersections.",
        "Implemented responsive motor speed and steering control logic in C to minimize overshoot and maintain smooth path tracking.",
      ],
      techStack: ["C", "Embedded Systems", "IR Sensors", "Motor Control"],
    },
  ],

  projects: [
    {
      id: "meal-ledger",
      title: "Meal Ledger",
      statusLabel: "Live",
      category: "Full-Stack",
      impactSummary:
        "Real-time mess & meal matrix terminal with decimal-safe accounting, 31-day interactive table, and Firebase sync.",
      techStack: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS", "Node.js"],
      metrics: "Mess Matrix · Live",
      year: "2026",
      githubUrl: "https://github.com/G-Sadi/Meal-Ledger",
      liveUrl: "https://meal-ledger-gold.vercel.app",
      caseStudy: {
        role: "Full-Stack Design & Implementation",
        scope: "31-day meal matrix, integer minor-unit ledger, Firebase Auth/Firestore, CSV import/export",
        shortVersion:
          "Shared mess accounting breaks when floating-point rounding and ad-hoc spreadsheets drift. Meal Ledger models every meal count, bazar purchase, and utility split in integer minor units with deterministic Hamilton remainder allocation and real-time Firestore sync.",
        problem:
          "Student mess managers relied on error-prone manual spreadsheets for daily meal counts, bazar expenses, deposits, and shared utility splits.",
        architecture:
          "Built with Next.js App Router, strict TypeScript, TanStack Table, Recharts, and Firebase Auth + Cloud Firestore with Manager vs. Member role separation.",
        architectureSteps: [
          { label: "Client Terminal", detail: "Next.js App Router + TanStack 31-day sticky matrix" },
          { label: "Decimal-Safe Math", detail: "Integer minor-unit ledger + Hamilton remainder allocation" },
          { label: "Realtime Sync", detail: "Cloud Firestore listeners with Manager/Member role guards" },
          { label: "Audit & Export", detail: "Itemized bazar feed, CSV import/export, 1-click Undo Toast" },
        ],
        decisions: [
          "Engineered integer minor-unit math and Hamilton largest-remainder allocation to guarantee zero floating-point rounding drift.",
          "Designed a 31-day sticky-column TanStack Table matrix on desktop with a mobile-first Personal Summary & Meal Checklist view.",
          "Added CSV spreadsheet import/export, itemized bazar feeds, and 1-click Undo Toast on manager edits.",
        ],
        tradeoffs: [
          "Kept per-month documents compact in Firestore for sub-100ms listener hydration instead of normalizing every cell into separate subcollections.",
          "Prioritized instant optimistic UI with Undo Toast over multi-step confirmation modals for high-frequency daily meal entry.",
        ],
        verification: [
          "Verified zero-cent rounding invariants across uneven member splits and mid-month rate changes.",
          "Tested Manager vs. Member role boundaries and offline-to-online Firestore reconciliation.",
        ],
        outcome:
          "Deployed live on Vercel at meal-ledger-gold.vercel.app, replacing manual monthly mess sheets with real-time financial transparency.",
      },
    },
    {
      id: "field-shift",
      title: "Field Shift",
      statusLabel: "Live",
      category: "AI / Systems",
      impactSummary:
        "3D agricultural digital twin translating NASA Earth Observation telemetry (SMAP, MODIS, POWER) into proactive farm decisions.",
      techStack: ["JavaScript", "Three.js", "Node.js", "Express", "Gemini AI"],
      metrics: "3D Farm Twin · Live",
      year: "2026",
      githubUrl: "https://github.com/G-Sadi/ASL-Spectra-Field-Shift",
      liveUrl: "https://g-sadi.github.io/ASL-Spectra-Field-Shift/",
      caseStudy: {
        role: "Systems & Frontend Architecture",
        scope: "60fps WebGL 3D terrain, 64-Zilla GIS explorer, NASA EO ingestion, EN/BN AI Farmer Buddy",
        shortVersion:
          "Raw satellite datasets are illegible to smallholder farmers. Field Shift fuses NASA SMAP, MODIS, POWER, MERRA-2, and ECOSTRESS telemetry into a 60fps Three.js 3D farm twin paired with a bilingual English/Bangla Gemini AI advisor.",
        problem:
          "Smallholder farmers struggle to interpret raw NASA satellite telemetry for soil moisture, heat stress, and irrigation timing.",
        architecture:
          "Built a 60fps Three.js WebGL 3D farm twin and 64-Zilla Leaflet satellite GIS layer backed by an Express/Node.js API and bilingual (EN/BN) Gemini AI Farmer Buddy.",
        architectureSteps: [
          { label: "NASA EO Telemetry", detail: "SMAP soil moisture, MODIS NDVI, POWER weather & ECOSTRESS" },
          { label: "Express API", detail: "Normalizes district telemetry & computes crop-stress indices" },
          { label: "Three.js 3D Twin", detail: "Interactive 60fps WebGL plot terrain & moisture heatmap" },
          { label: "Bilingual Copilot", detail: "Gemini AI Farmer Buddy delivering EN / বাংলা guidance" },
        ],
        decisions: [
          "Fused NASA SMAP, MODIS, POWER, MERRA-2, and ECOSTRESS telemetry into actionable crop-stress alerts.",
          "Rendered interactive 3D terrain and crop plots in Three.js so moisture and heat anomalies are immediately legible.",
          "Added bilingual English/Bangla AI guidance tailored to smallholder farmers in Bangladesh.",
        ],
        tradeoffs: [
          "Pre-aggregated district-level NASA baselines for instant client rendering while keeping live API hooks for dynamic queries.",
        ],
        verification: [
          "Validated 64-Zilla spatial mapping and 60fps WebGL frame pacing across desktop and mobile viewports.",
        ],
        outcome:
          "Built for NASA Space Apps 2026 Global Challenge with Team ASL_Spectra and deployed live on GitHub Pages.",
      },
    },
    {
      id: "civic-grid",
      title: "CivicGrid",
      statusLabel: "Live",
      category: "Full-Stack",
      impactSummary:
        "Smart city governance & infrastructure portal with RCPSP project scheduling, interactive Leaflet GIS maps, and Gemini AI copilot.",
      techStack: ["React", "TypeScript", "FastAPI", "Python", "Leaflet"],
      metrics: "Civic GIS OS · Live",
      year: "2026",
      githubUrl: "https://github.com/G-Sadi/Smart-City-Management-Project",
      liveUrl: "https://g-sadi.github.io/Smart-City-Management-Project/",
      caseStudy: {
        role: "Full-Stack & Optimization Engineering",
        scope: "RCPSP solver, Leaflet GIS corridor map, FastAPI backend, Gemini 2.5 Flash copilot",
        shortVersion:
          "Urban infrastructure projects collide when crews, budgets, and road corridors are scheduled in silos. CivicGrid pairs a FastAPI Resource-Constrained Project Scheduling (RCPSP) solver with an interactive Leaflet GIS portal and Gemini AI planning copilot.",
        problem:
          "Municipal planners lacked a unified portal to schedule public infrastructure projects under resource constraints while visualizing spatial impact on city maps.",
        architecture:
          "Paired a React 19 + TypeScript + Leaflet GIS frontend with a FastAPI Python backend running RCPSP scheduling optimization on real CSV datasets and a Gemini AI copilot.",
        architectureSteps: [
          { label: "Civic Datasets", detail: "CSV infrastructure tasks, crew capacities & budget windows" },
          { label: "FastAPI RCPSP", detail: "Resource-constrained scheduler resolving dependency conflicts" },
          { label: "Leaflet GIS Layer", detail: "Interactive city corridor map & spatial impact overlays" },
          { label: "Gemini Copilot", detail: "Natural-language bottleneck & trade-off summaries" },
        ],
        decisions: [
          "Implemented Resource-Constrained Project Scheduling (RCPSP) solvers to prevent overlapping municipal budget and crew bottlenecks.",
          "Integrated OpenStreetMap/Leaflet spatial layers for live project corridor inspection and dataset filtering.",
          "Added an AI planning copilot powered by Gemini 2.5 Flash to summarize bottlenecks and trade-offs.",
        ],
        tradeoffs: [
          "Used deterministic heuristic RCPSP priority rules for sub-second interactive re-scheduling instead of slow exact MILP solvers.",
        ],
        verification: [
          "Tested schedule feasibility against overlapping resource pools and verified GIS corridor filtering.",
        ],
        outcome:
          "Shipped a live civic-tech portal deployed on GitHub Pages for interactive municipal project planning and GIS visualization.",
      },
    },
    {
      id: "night-watch",
      title: "Night Watch",
      statusLabel: "Live Demo",
      category: "AI / Systems",
      impactSummary:
        "Real-time banking Fraud Detection API handling out-of-order event streams, integer-only ledger math, and LLM-isolated fraud rule ASTs.",
      techStack: ["Python", "FastAPI", "Uvicorn", "Gemini AI", "Docker", "Pytest"],
      metrics: "Fraud Detection API · FastAPI",
      year: "2026",
      githubUrl: "https://github.com/G-Sadi/Spectra-Night-Watcher",
      liveUrl: "/case-studies/night-watch#demo",
      caseStudy: {
        role: "Backend Systems & Rule Engine Design",
        scope: "POST /decide pipeline, out-of-order sequencer, SHA-256 idempotency, typed JSON AST compiler",
        shortVersion:
          "Real-time fraud engines fail when events arrive out of order or floating-point rounding corrupts ledger reserves. Night Watch is a single-process FastAPI decision service with per-session asyncio locks, integer-only accounting, and LLM-isolated AST fraud rules.",
        problem:
          "Banking fraud pipelines must enforce dynamic natural-language compliance rules over concurrent, out-of-order transaction streams without leaking customer PII to LLMs or suffering floating-point drift.",
        architecture:
          "Single-process Python 3.11 + FastAPI + Uvicorn service maintaining isolated per-session_id state behind asyncio.Lock, a 7-step synchronous decision pipeline, and SHA-256 cached Gemini AST rule compilation.",
        architectureSteps: [
          { label: "POST /decide", detail: "Raw-bytes JSON parser with strict int-only boundary validation" },
          { label: "Session Sequencer", detail: "Per-session asyncio.Lock, gap timer & SHA-256 idempotency" },
          { label: "7-Step Pipeline", detail: "Synchronous ledger credit/debit, reserves & hold evaluation" },
          { label: "LLM AST Isolation", detail: "Gemini compiles rules to typed JSON ASTs; zero PII sent" },
        ],
        decisions: [
          "Enforced strict Python integer-only ledger math at the API boundary, rejecting booleans and floats to eliminate rounding drift.",
          "Isolated LLM usage strictly to SESSION_START and RULES_UPDATE rule compilation into typed JSON ASTs cached by SHA-256.",
          "Implemented per-session event sequencing with gap timers and SHA-256 idempotency keys for deterministic out-of-order stream handling.",
        ],
        tradeoffs: [
          "Chose in-memory per-session SessionState with zero database overhead for predictable sub-millisecond decision latency.",
        ],
        verification: [
          "Verified 15-type schema validation, concurrent session isolation, and deterministic replay across Pytest fixture suites.",
        ],
        outcome:
          "Engineered a containerized FastAPI fraud decision engine with strict PII isolation and deterministic out-of-order event enforcement.",
      },
    },
  ],

  skills: [
    {
      number: "01",
      category: "Languages",
      items: [
        { name: "C" },
        { name: "Python", learning: true },
      ],
    },
    {
      number: "02",
      category: "Frontend",
      items: [
        { name: "HTML5" },
        { name: "CSS" },
      ],
    },
    {
      number: "03",
      category: "Backend & APIs",
      items: [
        { name: "Node.js", learning: true },
      ],
    },
    {
      number: "04",
      category: "Data & Infra",
      items: [
        { name: "Firebase", learning: true },
        { name: "Vercel", learning: true },
      ],
    },
    {
      number: "05",
      category: "Testing & Tools",
      items: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "npm", learning: true },
      ],
    },
  ],

  contributions: {
    totalLastYear: 1248, // [EDIT_HERE]
    streakDays: 42, // [EDIT_HERE]
  },

  globalReach: {
    totalVisitors: 0,
    visitorsByCountry: {},
  },

  achievements: [
    {
      id: "sololearn-machine-learning",
      title: "Machine Learning for Beginners — Sololearn",
      detail:
        "Completed Sololearn's Machine Learning for Beginners certification demonstrating theoretical and practical understanding of foundational ML concepts and workflows.",
      date: "Dec 21, 2026",
      badge: "Certified",
      issuer: "Sololearn",
      credentialId: "CC-ZCMYQSCB",
      certificateUrl: `${basePath}/certificates/sololearn-machine-learning.jpg`,
      verifyUrl: "https://www.sololearn.com/certificates/CC-ZCMYQSCB",
    },
    {
      id: "sololearn-prompt-engineering",
      title: "Prompt Engineering Certification — Sololearn",
      detail:
        "Completed Sololearn's Prompt Engineering certification covering structured prompting, context design, and practical LLM workflow engineering.",
      date: "Dec 08, 2026",
      badge: "Certified",
      issuer: "Sololearn",
      credentialId: "CC-IGLMZVXR",
      certificateUrl: `${basePath}/certificates/sololearn-prompt-engineering.jpg`,
      verifyUrl: "https://www.sololearn.com/certificates/CC-IGLMZVXR",
    },
    {
      id: "nasa-space-apps-2026",
      title: "NASA Space Apps Challenge 2026 — Galactic Problem Solver",
      detail:
        "Awarded Galactic Problem Solver recognition for participating with Team ASL_Spectra and building Field Shift, a 3D agricultural digital twin powered by NASA Earth Observation telemetry.",
      date: "Nov 14–15, 2026",
      badge: "Global Challenge",
      issuer: "NASA Space Apps Challenge",
      certificateUrl: `${basePath}/certificates/nasa-space-apps-2026.jpg`,
    },
    {
      id: "icpc-2026-prelim",
      title: "ICPC 2026 Preliminary Contest — Competitive Programming Participant",
      detail:
        "Competed in the International Collegiate Programming Contest (ICPC) 2026 Preliminary round, solving algorithmic problems under timed team constraints.",
      date: "2026",
      badge: "ICPC",
      issuer: "ICPC",
    },
    {
      id: "aethermind-brac-2026",
      title: "AetherMind AI Hackathon — BRAC University",
      detail:
        "Participated in the AetherMind AI Hackathon hosted at BRAC University, prototyping and pitching applied AI engineering solutions under rapid hackathon deadlines.",
      date: "2026",
      badge: "Hackathon",
      issuer: "BRAC University",
    },
  ],

  education: [
    {
      id: "bsc-cse",
      institution: "Mymensingh Engineering College",
      degree: "B.Sc. in Computer Science and Engineering (1st Year, 1st Semester)",
      period: "2026 – 2030 (Session 2025–26)",
      gpa: "Undergraduate",
    },
    {
      id: "hsc",
      institution: "Higher Secondary Certificate (HSC)",
      degree: "Science",
      period: "Completed",
      gpa: "GPA 5.00 / 5.00",
    },
    {
      id: "ssc",
      institution: "Secondary School Certificate (SSC)",
      degree: "Science",
      period: "Completed",
      gpa: "GPA 4.78 / 5.00",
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
    ...(site.socials.linkedin && !site.socials.linkedin.includes("EDIT_HERE")
      ? [`- LinkedIn: ${site.socials.linkedin}`]
      : []),
    ...(site.socials.youtube ? [`- YouTube: ${site.socials.youtube}`] : []),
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
