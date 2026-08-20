# Nexa — Landing Page

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide icons.
"Liquid glass" UI system on a black background, matching the layout/animations
you specced: hero with crossfading looped video, about, featured video,
philosophy (Ideas x Execution), and services sections.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
```

## Add your own videos

The original spec pointed at video files hosted on someone else's CDN, so
those aren't included here — reusing another site's actual media isn't
something I can do. Instead, every video slot gracefully falls back to a
soft animated gradient until you drop in your own clip. Add .mp4 files at:

- public/videos/hero.mp4 — hero background
- public/videos/approach.mp4 — "Our Approach" featured section
- public/videos/philosophy.mp4 — Ideas x Execution left column
- public/videos/service-1.mp4 — Discovery & Planning card
- public/videos/service-2.mp4 — Design & Execution card

Same filenames, no code changes needed — they'll just start playing.

## Copy / branding

- Brand name in the navbar is currently a placeholder ("Nexa") — swap it in
  src/components/Hero.tsx.
- Headline: "You dream it, we build it." — the through-line across the whole
  page is: the client owns the business/idea, you own the build (the app,
  the website, the code).
- Update social/contact links in Hero.tsx (currently # placeholders).
