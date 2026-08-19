# Decisions

## Design direction

A first pass at this used a near-black + purple/indigo dashboard-with-sidebar
look — which, on review, reads as a generic "dark SaaS" template and sits
too close to Linear's own visual signature to feel like an original take.

The current direction is a blueprint/drafting-table concept: navy
(`#0b1526`) instead of near-black, a faint cyan grid as structural
linework (not decoration), and a single amber accent (`#f2a63c`) reserved
for interactive/annotation moments — CTAs, active states, the one stamp
on the page. Section headers are framed like drawing-sheet metadata
("Sheet 02 — Product value"), feature cards are numbered like figures
("Fig. 01"), and the product mock's window chrome reads like a drawing
title block instead of a generic browser bar. Typography pairs Space
Grotesk (headlines) with JetBrains Mono (labels, nav, all UI chrome) —
the monospace does a lot of the "technical, drafted-not-decorated" work.
The metaphor is intentional: a product-management tool is where a team's
build plan lives, so the homepage borrows the visual language of a
blueprint rather than a generic dark dashboard.

## Key trade-off (time-boxed)

Given the assessment's scope, I built one interactive dashboard mock
(`ProductPreview`) and reused its mock data across the feature cards and
workspace showcase section, rather than building three separate bespoke
dashboards. This keeps the codebase small and consistent while still
satisfying "show the product, don't just describe it" in three different
visual treatments (kanban board, mini feature cards, bento-style overview).

## What I'd improve with a full week

- Real drag-and-drop for the kanban board (currently: click to advance
  status, which is honest about being a mock rather than faking DnD).
- A command palette (`⌘K`) micro-demo, since it's core to Linear's identity.
- Visual regression testing (Playwright + screenshots at 390/768/1024/1440)
  instead of manual viewport checks.
- More deliberate copy variation across sections to avoid repeating
  "workspace" as often as it currently appears.

## Where AI was used

I used Claude to scaffold the Vite/Tailwind/TypeScript project, generate
the component structure, and write the initial copy and mock data. The
overall structure, section order, and requirements came from the
assessment brief itself.

## What I verified/modified

- Ran `npm run build` (TypeScript project build + Vite) to confirm there
  are no type errors and the production bundle compiles cleanly.
- Checked all four breakpoints (390 / 768 / 1024 / 1440) for horizontal
  overflow; the kanban board and issue table scroll horizontally *inside
  their own container* on narrow screens rather than the page itself.
- Deliberately kept the feature-card and showcase-section visuals static
  (no hover flips or extra micro-animations on them) so the dashboard's
  status-change interaction remains the one purposeful interaction on the
  page, per the "don't animate everything" requirement.
- Confirmed no fabricated stats, testimonials, or logos are present
  anywhere on the page.

## Responsive & accessibility decisions

- Mobile nav collapses into a full-width menu instead of a drawer, to
  avoid extra transform/overflow complexity at small viewports.
- The dashboard's sidebar and detail rail (desktop-only panels) are
  hidden below `md`/`lg` rather than squeezed, since a project sidebar
  with 5 items is not usable at 360px of available width.
- Scroll-reveal animation and smooth scrolling both respect
  `prefers-reduced-motion` via a media query check.
- Interactive elements are real `<button>`/`<a>` elements (not `<div>`
  with `onClick`) so they're keyboard-reachable by default, with a
  visible `:focus-visible` ring defined globally.

## Why the product preview is a frontend mock, not a real app

The brief is for the marketing homepage, not the product itself — a
backend-connected board would require auth, persistence, and API design
that's out of scope for a homepage assessment, and would also risk
looking like an attempt to reverse-engineer Linear's actual product.
A frontend-only mock with locally-managed React state demonstrates the
same UI/interaction skill (layout, state, animation) without pretending
to be, or requiring, the real application.
