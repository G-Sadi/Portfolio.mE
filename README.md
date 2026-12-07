# Portfolio — CSE Software & Systems Engineer

A dark-first editorial personal portfolio built with **Next.js (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**—engineered for zero-config deployment on **Vercel** and clean version control on **GitHub**.

---

## Features

- **Dark-First Editorial Theme** with optional Light Mode toggle (`T` keyboard shortcut or navbar button).
- **60fps Custom Cursor** (`src/components/CustomCursor.tsx`) powered by Framer Motion `useMotionValue` and `useSpring` (zero React re-renders on mouse move), context-aware morphing (`View` pill on project cards, magnetic pull on buttons), and automatic opt-out on touch devices and `prefers-reduced-motion`.
- **Single-File Data Layer** (`src/data/portfolio.ts`) with `[EDIT_HERE]` markers so you can personalize all content in ~2 minutes without modifying UI components.
- **Interactive Hero Terminal** (`whoami.ts` / `stack.json` / `focus.sh`) + staggered motion choreography.
- **Case-Study Project Architecture** with `layoutId` category filters and an accessible modal detailing **Problem -> Architecture -> Key Engineering Decisions -> Outcome**.
- **Scroll-Linked Experience Timeline**, **Skills Matrix**, **One-Click Copy Email** with toast confirmation, and a **Validated Contact Form**.
- **Production SEO**: OpenGraph & Twitter metadata, `robots.ts`, and `sitemap.ts`.

---

## 1. Local Setup

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## 2. Personalize in 2 Minutes (`src/data/portfolio.ts`)

1. Open `src/data/portfolio.ts` and search for `[EDIT_HERE]`.
2. Update:
   - `site`: `monogram`, `name`, `role`, `url`, `email`, `socials`, and `resumeUrl`.
   - `hero`: availability pill, headline, and terminal tabs.
   - `about`: narrative paragraphs and Bento highlight cards.
   - `projects`: titles, impact summaries, metrics, tech stacks, repo/demo URLs, and case studies.
   - `skills` & `timeline`: coursework, internships, hackathons, and technical stack.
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

## 4. Push to GitHub & Deploy to Vercel

### Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial CSE portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Deploy to Vercel (Zero-Config)

1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Add optional environment variables in **Project Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://your-domain.vercel.app`)
   - `NEXT_PUBLIC_FORMSPREE_URL` (if using Formspree)
3. Click **Deploy**. Vercel automatically detects Next.js and builds with zero extra configuration.
