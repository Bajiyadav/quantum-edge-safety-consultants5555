# Quantum Edge Safety Consultants — Website

Premium dark-theme marketing site built on Next.js 16 (App Router), TypeScript,
Tailwind CSS 4.3, and Framer Motion.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

- **Next.js 16** — App Router, Turbopack
- **TypeScript**
- **Tailwind CSS 4.3** — CSS-first config via `@import "tailwindcss"` in
  `app/globals.css` and `@theme inline` tokens. **No `tailwind.config.ts`
  file** — this is intentional and matches Tailwind v4 conventions.
- **Framer Motion** — scroll reveals, hover states, animated counters,
  floating particles, marquee
- **lucide-react** — icon set
- **next/font/google** — Space Grotesk (display), Inter (body), JetBrains
  Mono (data/readout labels)

## Project structure

```
app/
  layout.tsx       Root layout, fonts, metadata
  globals.css       Design tokens, utilities, keyframes (Tailwind v4 @theme)
  page.tsx          Assembles all sections
components/
  Navbar.tsx
  Hero.tsx
  ControlPanel.tsx  Signature animated control-room readout (hero)
  Stats.tsx
  Services.tsx
  Industries.tsx
  WhyChooseUs.tsx
  Framework.tsx     4-stage ASSESS -> DESIGN -> DEPLOY -> SUSTAIN process
  CaseStudies.tsx
  Testimonials.tsx
  Faq.tsx
  ContactCta.tsx
  Footer.tsx
  AnimatedCounter.tsx
  SectionLabel.tsx
lib/
  content.ts        Single source of truth for all copy/data, including
                     GOOGLE_FORM_URL
```

## Lead generation

Every CTA button (Book Consultation, Request Proposal, Get Free Assessment,
Contact Expert, Schedule Audit) opens:

```
https://forms.gle/iQYoRffweZGCZDKS7
```

This is defined once as `GOOGLE_FORM_URL` in `lib/content.ts` — update there
to change it everywhere.

## Design notes

The palette and motion language are built around an industrial
control-room/SCADA metaphor rather than a generic "dark plus accent" look:

- Colors: near-black base (#05070A), deep navy panels (#0B1320, #11203A),
  safety-orange signal (#FF5A1F), a secondary green "live" signal (#3DDC97)
  used sparingly for status indicators.
- Type: Space Grotesk for display headlines, Inter for body copy,
  JetBrains Mono for stat labels, eyebrows, and "readout" text, echoing
  instrumentation and spec-sheet typography.
- Signature element: the hero's ControlPanel component — an animated node
  grid and live status readout, standing in for a generic floating-particle
  hero and tying directly to the subject matter.
- Section labels use a `// 01` engineering-comment prefix rather than plain
  numbered circles.

## Deployment (Vercel)

```bash
vercel deploy
```

No environment variables required. The Google Form URL is the only external
dependency and is hardcoded by design (per brief) in `lib/content.ts`.

## Notes on this build environment

This project was built and verified (tsc --noEmit, eslint, next build) in a
sandboxed container without access to fonts.googleapis.com or a Chromium
binary, so font fetching and a visual screenshot could not be captured here.
The build pipeline, all routes, and static generation were confirmed to
compile successfully; next/font/google will fetch normally on Vercel or any
machine with standard internet access.
