@AGENTS.md

# Clothing brand website: working rules

## Source of truth
- `brand/BRIEF.md` is the brief. Read it before any design work. If a field is empty, ask; never invent brand facts, prices, reviews, press logos or stock counts.
- `brand/photos/` holds the brand's own product and campaign photos. `brand/references/` holds screenshots of sites the owner likes: study the relationships (spacing, scale, pacing), never copy a brand's look, logo or copy.

## Stack
- Next.js (App Router, TypeScript) + Tailwind CSS v4. This Next.js version differs from older ones: check `node_modules/next/dist/docs/` before using an API.
- Use `next/image` for every photo. Motion: CSS first; add Framer Motion or GSAP only when a moment needs it, always with a `prefers-reduced-motion` fallback.

## Design skills in `.claude/skills/`
- **hallmark**: use when building a new page or section. Its Floor rules are binding.
- **unslop**: use only to audit or polish an existing screen that looks generic.
- **web-design-guidelines** (Vercel): run as a review pass on changed UI files before calling a page done.
Don't stack them on the same task; pick the one that fits.

## Definition of done for any UI change
1. `npm run build` passes and `npm run lint` is clean.
2. `npm run shots` (dev server running) captures desktop 1440px and mobile 390px screenshots into `screenshots/`. Look at them before reporting.
3. No horizontal scroll on mobile, focus states visible, alt text on every image.

## Git
- Default branch is `main`; push there directly (no pull requests unless asked).
