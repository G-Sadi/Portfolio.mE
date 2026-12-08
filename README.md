# Portfolio — CSE Software & Systems Engineer

A dark-first editorial personal portfolio built with **Next.js 16 (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**—engineered for zero-config deployment on **Vercel** and automated static deployment on **GitHub Pages**.

---

## Features

- **Editorial Engineering Architecture:** Sticky glassmorphic top header (`Experience`, `Projects`, `Skills`, `Reach`, `Resume`), right-side `"On this page"` scrollspy rail on desktop (`xl+`), and a `Ctrl/Cmd + K` **Command Palette** for instant navigation and case-study lookup.
- **Dark-First Theme & Shortcuts:** Deep obsidian canvas (`#09090B`) with optional Light Mode toggle (`T` keyboard shortcut or header toggle).
- **60fps Custom Cursor** (`src/components/CustomCursor.tsx`): Dual-layer cursor powered by Framer Motion `useMotionValue` and `useSpring` (zero React re-renders on mouse move), context-aware `"View"` pill morphing on project cards, magnetic pull on buttons, and automatic opt-out on touch devices and `prefers-reduced-motion`.
- **Single-File Data Layer** (`src/data/portfolio.ts`): All profile details, terminal tabs, expandable experience metadata, projects, `01`–`06` skills, contributions, achievements, education, and `#reach` regions centralized with `[EDIT_HERE]` markers.
- **Hero & Agent Ready:** Availability & live online status pills, interactive macOS terminal (`whoami.ts` / `stack.json` / `focus.sh`), and a one-click **`Copy for agents`** button that exports your structured profile as Markdown.
- **Expandable Experience & Case-Study Projects:** Metadata grids (`Employment Type`, `Period`, `Duration`) with `"Read more"` accordions, `layoutId` project category filters, and accessible Case Study modals (**Problem -> Architecture -> Key Engineering Decisions -> Outcome**).
- **01–06 Numbered Skills & GitHub Contributions Heatmap:** Layered technical taxonomy (`Languages`, `Frontend`, `Backend & APIs`, `Data & Infra`, `Auth & Security`, `Scale, Testing & Tooling`) plus a 52-week GitHub contribution graph (automatically hydrates live public data when `githubUsername` is set).
- **Global Reach (`#reach`) & Contact:** Interactive SVG World Map showing timezone overlap across global hubs, `"Scrolled Too Far"` Get In Touch callout, one-click Copy Email toast, validated Contact Form (Formspree/Resend ready), and closing Kent Beck quote footer.

---

## 1. Local Setup

```bash
# Install dependencies
npm install --legacy-peer-deps

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## 2. Personalize in 2 Minutes (`src/data/portfolio.ts`)

1. Open `src/data/portfolio.ts` and search for `[EDIT_HERE]`.
2. Update:
   - `site`: `monogram`, `name`, `role`, `url`, `email`, `githubUsername`, `socials`, `craftedIn`, and `resumeUrl`.
   - `hero`: availability pill, headline, and terminal tabs.
   - `about`, `experience`, `projects`, `skills`, `contributions`, `achievements`, `education`, and `contact.regions`.
3. Replace `public/resume.pdf` with your actual resume PDF (or point `site.resumeUrl` to an external hosted PDF).

---

## 3. Optional Contact Form Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

- **Formspree (Zero-Backend):** Create a form at [formspree.io](https://formspree.io) and set `NEXT_PUBLIC_FORMSPREE_URL=https://formspree.io/f/yourFormId`.
- **Resend (Custom API Route):** Follow the inline comments inside `src/components/ContactSection.tsx` to add a `src/app/api/contact/route.ts` handler with `RESEND_API_KEY`.

---

## 4. Deployment (GitHub Pages & Vercel)

### GitHub Pages (Automated via `.github/workflows/deploy.yml`)
1. Push to `main` on GitHub.
2. In **Settings -> Pages**, set **Source** to **GitHub Actions**.
3. The workflow builds a static export (`output: "export"`) with `basePath: "/Portfolio.mE"` and publishes `./out`.

### Vercel (Zero-Config)
1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Add optional environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORMSPREE_URL`).
3. Click **Deploy**. Vercel automatically builds with zero extra configuration.
