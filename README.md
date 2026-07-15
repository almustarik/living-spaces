# MOSS & MORTAR

**We turn forgotten spaces into living environments.**

A cinematic, scroll-driven landing page for a fictional biophilic interior & urban garden
design studio in Dhaka — built for the [Greatest Animated Landing Page Ever](https://codetv.dev/hackathon/greatest-animated-landing-page-ever) challenge.

> Live demo: _coming soon_
>
> Screenshots: _coming soon_

---

## The challenge brief

*Help people reconnect with the world outside their screens.*

Instead of writing that sentence on a hero banner, the whole page **performs** it.
You arrive in an empty concrete room. As you scroll, light warms, a vine draws itself
around the headline, planters land on an abandoned rooftop, plants rise out of them,
and the interface itself shifts from concrete grey to moss green. The final screen
tells you the truth every website is afraid to say:

```
YOU HAVE SCROLLED
FAR ENOUGH.

NOW GO OUTSIDE
AND GROW SOMETHING.
```

The emotional sequence: **EMPTY → CURIOUS → GROWING → ALIVE → GO OUTSIDE.**

## Creative concept

The page is one continuous transformation of a cold architectural space into a living
botanical environment:

1. **Hero — The Empty Space.** A quiet concrete interior. Dust motes in window light,
   a leaf shadow, one vine slowly entering as you scroll.
2. **Manifesto.** Editorial statement lines that brighten in the reading zone; the
   load-bearing words turn green — the first color change of the story.
3. **From Empty to Alive.** The centerpiece: a pinned, scrubbed transformation of an
   abandoned rooftop built in four stages — `01 LIGHT · 02 TEXTURE · 03 GROWTH · 04 LIFE` —
   each stage a separate transparent layer composited over the empty scene.
4. **Garden Showcase.** Four projects, four different layouts (before/after wipe,
   image-left, image-right, cinematic overlay) driven entirely by content JSON.
5. **Meet the Residents.** A botanical casting catalogue — a pinned horizontal gallery
   where plants lean out of arched frames and reveal their care notes.
6. **Process.** A root grows through the four steps of how the studio works
   (horizontal on desktop, vertical on mobile).
7. **Leave the Screen.** Darkness, then a point of light grows into sunrise, leaves
   frame the viewport, and you're invited to plant a seed — a 2.5 second ritual where
   a seed drops, a stem rises and two cotyledons open. *"Everything living begins small."*

Meanwhile `ThemeShift` tweens the page's CSS custom properties per section, so the whole
site slowly comes alive: concrete → warm earth → moss.

## Tech stack

- **Next.js 15** (App Router, fully static output) + **TypeScript** (strict)
- **Tailwind CSS 4**
- **GSAP + ScrollTrigger** — all scroll choreography
- **Lenis** — smooth scrolling, wired into GSAP's ticker
- **Zod** — content files are validated at build time
- **Lucide React** — the few icons used
- No backend, no CMS, no UI kit, no tracking.

## Main animations

| Animation | Where | How |
| --- | --- | --- |
| Growing vine | Hero | Original hand-drawn SVG path; `stroke-dashoffset` scrubbed by scroll, leaves placed with `getPointAtLength` and unfurled with `back.out` |
| Line-masked text reveal | Everywhere | `TextReveal` — overflow-masked lines slide up; screen readers get one clean `aria-label` string |
| Rooftop transformation | Section 3 | Pinned 320%-tall scrub timeline compositing 5 image layers + stage rail + particles |
| Before/after wipe | Showcase | `clip-path: inset()` scrubbed as the block crosses the viewport — the scroll does the gardening, no slider handle |
| Horizontal plant gallery | Residents | Pinned track translated by `scrollWidth − viewport`; native snap carousel on touch |
| Root line | Process | Scaled line + branch nodes and step reveals keyed to the root tip's progress |
| Sunrise finale | Final CTA | A 96px radial-gradient disc scaled ×14 under a scrub, then leaves close in |
| Seed planting | Final CTA | Click-triggered timeline: bounce drop → stem draw → cotyledons open → `aria-live` message |
| Living background | Whole page | Sections declare `data-bg`/`data-fg`; ScrollTriggers tween the CSS variables the `body` reads |

## Content management

All copy, projects, plants and process steps live in `src/content/*.json` and are parsed
through Zod schemas (`src/types/content.ts`) at build time — a typo in a content file
fails the build instead of silently rendering a broken section. Components receive
typed data as props; nothing editorial is hard-coded in a component.

Even each showcase project's **layout variant** (`fullBleed`, `imageLeft`, `imageRight`,
`overlay`) is content, so the page rhythm can be re-edited without touching code.

## Accessibility decisions

- `prefers-reduced-motion` is honored globally: Lenis is disabled, pins/scrubs are
  replaced with static final states or instant crossfades, and every narrative element
  is fully readable with zero motion. The hook (`useGSAPContext`) passes the preference
  into every animation setup so each one declares its own fallback in one place.
- Split text is aria-hidden with a single `aria-label` string on the container.
- The plant care panel opens on hover, keyboard focus **and** tap (`aria-expanded`);
  nothing is hover-only.
- The mobile menu manages `aria-expanded`/`aria-controls`; the seed message is announced
  via `aria-live`.
- Semantic landmarks, one `h1`, ordered headings, visible focus rings, 44px touch targets.
- Sound is synthesized (WebAudio wind — no audio files), **off by default**, never autoplays.

## Performance decisions

- Fully static export — no server work at runtime.
- First Load JS ≈ 165 kB; GSAP + Lenis are the only animation dependencies.
- Every scroll effect animates `transform`, `opacity`, `clip-path` or CSS variables —
  no layout-thrashing properties.
- All images use `next/image` with `fill` + `sizes`; only the hero scene is `priority`.
- Placeholder art is generative SVG (tiny, sharp at any DPI); final photography should be
  AVIF/WebP per `README-images.md`.
- Idle animations are few, slow, and use `sine.inOut` so composited layers stay cheap.

## Local setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
npm run placeholders   # regenerate the placeholder art
```

## Deployment

The site is fully static. Deploy anywhere that runs Next.js (Vercel: push and import),
or wire up `output: "export"` in `next.config.ts` for plain static hosting.

## What I learned / animation notes

See [BUILD-LOG.md](BUILD-LOG.md) for the experiment notes — including why the
transformation section uses layered transparent scenes instead of an image sequence,
how the vine's leaves are positioned from the live path, and the timing values that
made the reveals feel calm instead of springy.

## Future improvements

- Real photography (specs ready in `README-images.md`)
- Per-project case study pages
- A lightweight WebGL displacement on the hero for fine pointers only
- Embla-powered plant gallery physics on touch

## Image credits

All current imagery is original generative SVG produced by `scripts/generate-placeholders.mjs`
for this project. No stock photography is included yet.
