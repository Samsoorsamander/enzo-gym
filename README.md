# ENZO GYM

Premium multilingual fitness **website demo** by Radefy Systems (English, Pashto, Dari).  
Built with Next.js App Router, GSAP, Motion, Lenis, and next-intl.

This is a portfolio demonstration of the quality of gym websites Radefy Systems can deliver — not a live gym business.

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

## Customize for a real gym client

Most branding and copy lives in configuration + translation files:

1. **`src/content/site.ts`** — name, URL, contact, hours, social profiles, map embed, `showTestimonials`, `isDemo`
2. **`src/content/trainers.ts`** — coach list + image IDs
3. **`src/content/membership.ts`** — plan structure
4. **`src/content/facilities.ts`**, **`programs.ts`**, **`testimonials.ts`**, **`images.ts`**
5. **`messages/en.json`**, **`ps.json`**, **`fa-AF.json`** — all visible copy (keep keys in sync)
6. Replace stock photos via `src/content/images.ts` (prefer licensed local `/images/...`; avoid AI people photos)
7. Set **`NEXT_PUBLIC_SITE_URL`** for production canonical/SEO URLs
8. Replace **`public/og.jpg`** and **`src/app/icon.svg`** with client brand assets
9. Fill real Instagram/Facebook/YouTube profile URLs (empty strings hide social links)
10. Set `site.isDemo = false` when shipping a real client site

## Stack

- Next.js + TypeScript
- next-intl
- GSAP ScrollTrigger + `@gsap/react`
- Motion for React
- Lenis smooth scroll
- CSS Modules + design tokens
- `next/image` + centralized image registry

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint
