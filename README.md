# Sadi — Software & Systems Portfolio

A dark-first editorial personal portfolio for **Sadi** (`G-Sadi`) built with **Next.js 16 (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**—modeled on a clean `715px` architectural editorial layout with full-bleed diagonal-striped dividers, `Pixelify Sans` display branding (`SADI`), a bespoke geometric **`S`** hero emblem, and an animated **Cyberpunk `+` crosshair cursor**.

---

## Features

- **Architectural Editorial Layout:** Centered `715px` reading column framed by vertical gutter rails, full-bleed `.striped-band` section separators, sticky `SADI` header (`Experience`, `Projects`, `Skills`, `Reach`, `Resume`), fixed right-side `"On this page"` scrollspy TOC, and floating bottom **`Search Ctrl K`** Command Palette.
- **Animated Cyberpunk `+` Crosshair Cursor** (`src/components/CustomCursor.tsx`): Zero-rerender `useMotionValue` + `useSpring` HUD cursor with an instant neon cyan/magenta `+` crosshair, spring-lagged corner reticle brackets (`45deg` target lock on links/buttons), `VIEW` HUD badge on project cards, and `(pointer: fine)` + `prefers-reduced-motion` safety.
- **Bespoke `S` Emblem Hero & Agent Mode:** Custom geometric **`S`** SVG monogram card, live `1 online` status badge, social quick links, and one-click **`Copy for agents`** Markdown exporter (`buildAgentProfileMarkdown`).
- **Expandable Experience & Case-Study Projects:** Metadata grids (`Employment Type`, `Period`, `Duration`) with `"Read more"` accordions, category filters, and Problem -> Architecture -> Decisions -> Outcome modals.
- **01–06 Numbered Skills & GitHub Contributions Heatmap:** Layered taxonomy plus a 52-week GitHub heatmap that hydrates live public activity for `@G-Sadi` (with deterministic fallback).
- **Reach (`#reach`) & Quote Footer:** Clean `Scrolled Too Far` Get In Touch callout, one-click Copy Email toast, validated Contact Form (Formspree/Resend ready), and closing Kent Beck quote (`Design by Sadi`).

---

## 1. Local Setup

```bash
npm install --legacy-peer-deps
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
2. Update your LinkedIn URL, university name, CGPA, projects, or experience items.
3. Replace `public/resume.pdf` with your actual resume PDF.

---

## 3. Deployment (GitHub Pages & Vercel)

- **GitHub Pages:** Automated via `.github/workflows/deploy.yml` (`output: "export"`, `basePath: "/Portfolio.mE"`). Set **Settings -> Pages -> Source** to **GitHub Actions**.
- **Vercel:** Import `G-Sadi/Portfolio.mE` at [vercel.com/new](https://vercel.com/new) for zero-config deployment.
