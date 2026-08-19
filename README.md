# Linear Homepage Redesign

## Overview

This is an independent frontend redesign concept of Linear's marketing
homepage, built for a frontend engineering assessment. It is not affiliated
with or endorsed by Linear — it's an original visual direction and an
original set of components, built to demonstrate product design and
frontend engineering skill.

The homepage covers: navigation, hero, an interactive product dashboard
mock, a feature section, a workflow section, a workspace showcase section,
a closing CTA, and a footer. No backend, auth, or real data — everything is
static/mocked, as this is a marketing page, not the application itself.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 3
- No animation library — all motion is CSS transitions/keyframes plus a
  small `IntersectionObserver` hook for scroll reveals

## Features

- Fully responsive layout (390px → 1440px+), no horizontal scroll
- Interactive product dashboard: tab switching (Overview / Issues /
  Projects / Cycles) and a working issue-status interaction
- Scroll-reveal animation on the workflow steps, respecting
  `prefers-reduced-motion`
- Mobile navigation menu
- Semantic HTML, visible focus states, `aria-selected`/`aria-label` where
  relevant

## Project Structure

```
src/
  components/
    Navbar.tsx
    Hero.tsx
    ProductPreview.tsx   # interactive dashboard mock
    FeatureSection.tsx
    WorkflowSection.tsx
    ShowcaseSection.tsx
    CTASection.tsx
    Footer.tsx
    ui.tsx               # small shared primitives (Logo, Avatar, etc.)
  data/
    mock.ts              # mock issues/projects/activity used by the UI
  hooks/
    useScrollReveal.ts
  App.tsx
  main.tsx
  index.css
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output is written to `dist/`. `npm run preview` serves the production
build locally for a final check.

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. In Vercel, choose **New Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`. (Vercel detects these automatically.)
4. Deploy — no environment variables are required.

Alternatively, from the CLI:

```bash
npm install -g vercel
vercel --prod
```

See `DECISIONS.md` for the reasoning behind key design and engineering
choices.
