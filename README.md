# NUVERA — Finance Website (React + GSAP)

A premium, animated Finance marketing site inspired by the motion language
and editorial layout of studio sites like trionn.com, reinterpreted with a
finance-native design system (dark UI, lumen-green accent, transaction
"PulseGrid" canvas signature animation, animated counters, magnetic CTA,
smooth scrolling).

## Stack
- React 18 + Vite
- GSAP 3 (+ ScrollTrigger) — scroll reveals, counters, preloader, magnetic button
- Lenis (`@studio-freight/lenis`) — smooth/inertial scrolling
- Framer Motion — available for any extra micro-interactions
- lucide-react — icon set
- Plain CSS-in-component (`<style>` blocks) using CSS variables defined in `src/styles/global.css`

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/      Cursor, Preloader, Navbar, PulseGrid canvas, Counter
  sections/        Hero, About, KeyFacts, Platform, Security, Testimonials, CTA, Footer
  hooks/           useLenis (smooth scroll), useScrollReveal (GSAP ScrollTrigger reveal)
  styles/          global.css design tokens (color, type, spacing)
```

## Design tokens
Defined in `src/styles/global.css` as CSS variables: background `#06070a`,
accent `#36f1b0` (lumen green), secondary `#5b6cff`, display font
**Space Grotesk**, body font **Inter**, mono/data font **JetBrains Mono**.

## Customizing
- Replace copy/brand name "NUVERA" across `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`.
- Update stats in `KeyFacts.jsx` and ticker items in `Hero.jsx`.
- Swap icons/services in `Platform.jsx`.
- All animation timing lives close to each component for easy tuning.

## Notes
- Reduced-motion users automatically get near-instant transitions (see global.css media query).
- Custom cursor and Lenis auto-disable on touch devices.
