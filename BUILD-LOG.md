# Build log & animation notes

Working notes from building MOSS & MORTAR, kept honest and chronological.
These are the decisions that changed the feel of the page — the timing values,
dead ends and small wins.

## 1. The transformation section: layers beat image sequences

First instinct was an image-sequence scrub (the classic Apple-style canvas frames).
Dropped it quickly:

- a sequence needs 60–120 frames of a scene I don't have photography for yet;
- frames lock the art direction — every later tweak means re-rendering everything;
- decoded frames chew memory on mid-range phones.

Instead the rooftop is **five registered layers** (empty scene → light wash → deck →
planters → green → alive scene) composited in one pinned timeline. Each stage gets its
own motion verb: light *fades*, texture *lands* (small `yPercent` drop), growth *rises*
(`scaleY` from the pot line, `sine.inOut`), life *floods* (a `clip-path: circle()` iris
from the center of the seating area). The circle wipe was originally a crossfade —
it read as a JPEG loading. The iris reads as sunrise. Kept.

Pin length: tried `+=200%` (rushed), `+=450%` (users think the page is broken),
settled on `+=320%` with `scrub: 1` so the garden settles about a beat after the wheel stops.

## 2. The vine

The hero vine is one hand-drawn SVG path (drawn by eye against the headline block so it
skims the type without crossing a stem through any word). Growth is `stroke-dashoffset`
scrubbed over the hero's exit. Leaves are **not** positioned by hand: the component
samples `getPointAtLength` at eight stops, reads the local tangent, and rotates each
leaf ±58° off it, alternating sides. Redrawing the curve repositions every leaf for free.
Leaf pop uses `back.out(1.6)` — the only springy easing on the page; anywhere else it
felt cartoonish, but a leaf unfurling can overshoot a little.

## 3. Text reveals

One reusable `TextReveal` (masked lines, `yPercent: 110 → 0`, `expo.out`, 0.14s stagger).
Tried word-level staggering first — looked like a slot machine on three-line headlines.
Line-level is calmer and matches the "architecture magazine" register. Accessibility
note that shaped the API: the visual fragments are `aria-hidden`, the component takes a
mandatory `label` prop so screen readers always get one clean string.

## 4. The living background

The concrete→moss arc was originally per-section `background-color` on each `<section>`,
which produced hard seams at boundaries. Moved the color to two CSS variables on `:root`
(`--page-bg` / `--page-fg`) that the `body` reads, then let each section *declare* its
palette via `data-bg`/`data-fg` while ScrollTriggers tween the variables (0.9s,
`sine.inOut`). Sections are transparent; the page itself changes season. This is the
single highest-value trick on the page for the money.

## 5. Timing values that survived

- Lenis `duration: 1.15` — 1.4 felt like walking in syrup, 0.9 lost the calm.
- Headline reveal delay `0.35s` after load — enough for the paint to settle so the
  first thing you *see* move is the type, not a layout shift.
- Manifesto lines brighten across `88% → 45%` of the viewport — the reading zone,
  not the entry edge, so lines finish brightening exactly where your eyes are.
- Idle leaf sway: 5.5s period, ±1.8°. At ±4° the plants looked like they were in wind;
  at ±1.8° they look alive. That difference carries the whole "LIFE" stage.

## 6. Dead ends

- **WebGL displacement on the hero** — prototyped mentally, cut on the four-hour budget
  rule: one excellent transformation beats five unfinished effects.
- **Drag handle on the before/after** — replaced with a scroll-scrubbed wipe. A handle
  makes the user do the gardening; the scrub makes the page do it as they pass by,
  which is the story.
- **Framer Motion for micro-interactions** — everything fit in GSAP + CSS transitions;
  one animation system means one mental model for cleanup.

## 7. Reduced motion is a narrative mode, not a kill switch

Every animation setup receives the `prefers-reduced-motion` flag from one hook and
declares its *own* final state: the transformation shows the finished garden with the
closing line, the vine renders fully grown, text is simply visible. The story still
reads top to bottom — it's the difference between a film and its photo essay.
