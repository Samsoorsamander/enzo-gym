# ENZO GYM

Premium multilingual fitness website (English, Pashto, Dari) built with Next.js App Router, GSAP, Motion, and Lenis.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — middleware redirects to `/en`.

Locales:

- `/en` — English (LTR)
- `/ps` — Pashto (RTL)
- `/fa-AF` — Dari (RTL)

## Stack

- Next.js + TypeScript
- next-intl
- GSAP ScrollTrigger + `@gsap/react`
- Motion for React
- Lenis smooth scroll
- CSS Modules + design tokens
- `next/image` + centralized Unsplash/Pexels registry in `src/content/images.ts`

## Placeholders

Business details (address, phone, prices, trainer names, hours) are marked `PLACEHOLDER` until real Enzo Gym information is provided. Do not treat them as final public facts.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint
