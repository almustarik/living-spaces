# Image requirements — MOSS & MORTAR

Every image on the site currently ships as **generative SVG placeholder art**
(regenerate with `npm run placeholders`). This document specifies the final
photography that should replace each file. When a photo is ready, export it as
**WebP (or AVIF)**, drop it into the same folder, and update the matching path in
`src/content/*.json` or the component listed below.

## Shared art direction

- Natural daylight, warm neutral grading, deep botanical greens
- Modern architecture, minimal clutter, realistic scale
- No watermarks, no text inside images, no fantasy vegetation
- Landscape for full-width scenes, portrait for plants
- Target ≤ 300 KB per scene after compression

---

## Scenes

| File | Size / ratio | Scene | Appears in |
| --- | --- | --- | --- |
| `public/images/hero/empty-space.webp` | 1920×1200 · 16:10 | Empty modern interior: concrete wall, large window, strong natural side-light, one bench at most, generous negative space | Hero background (`HeroSection`) |
| `public/images/gardens/transformation-empty.webp` | 1920×1200 · 16:10 | Bare, slightly neglected rooftop: plain parapet, empty concrete floor, city haze beyond. Shot from a fixed tripod position | Transformation base layer |
| `public/images/gardens/transformation-alive.webp` | 1920×1200 · 16:10 | **Same rooftop, same camera position**, fully planted at golden hour: deck, planters, palms, seating | Transformation final layer + showcase before/after |
| `public/images/gardens/overlay-deck.webp` | 1920×1200 · transparent PNG/WebP | Deck flooring only, cut out on transparency, matching the rooftop perspective | Transformation stage 02 |
| `public/images/gardens/overlay-planters.webp` | 1920×1200 · transparent | Planters + furniture only, cut out on transparency | Transformation stage 02 |
| `public/images/gardens/overlay-green.webp` | 1920×1200 · transparent | The plants only, cut out on transparency | Transformation stage 03 |
| `public/images/gardens/floating-courtyard.webp` | 1920×1200 · 16:10 | Tropical rooftop retreat at evening: warm light, layered planting, a conversation corner | Showcase project 01 |
| `public/images/gardens/quiet-balcony.webp` | 1920×1200 · 16:10 | Compact railing balcony, hanging pothos, layered pots, morning light, a stool with a cup | Showcase project 02 |
| `public/images/gardens/living-wall.webp` | 1920×1200 · 16:10 | Vertical green wall (≈18×9 ft) in a bright commercial interior, bench in front | Showcase project 03 |
| `public/images/gardens/inner-forest.webp` | 1920×1200 · 16:10 | Dim, warm indoor garden: palms and monstera around a tall glowing window | Showcase project 04 |
| `public/images/textures/leaf-shadow.webp` | 1200×800 · transparent | Soft-focus leaf shadows on a white wall (shoot real shadows, high contrast, then knock out) | Hero, manifesto, finale framing |

> The three `overlay-*` layers and the two `transformation-*` scenes **must share one
> camera position** — the entire pinned section depends on the layers registering.
> Shoot the empty roof first, build the garden, reshoot, then mask the layers.

## Plants (portrait, isolated)

All plant portraits: **800×1000, 4:5 portrait, transparent background**, even soft
studio light, whole plant including pot, consistent pot style across the set.

| File | Subject |
| --- | --- |
| `public/images/plants/monstera.webp` | Monstera deliciosa |
| `public/images/plants/areca-palm.webp` | Areca palm |
| `public/images/plants/bird-of-paradise.webp` | Strelitzia nicolai |
| `public/images/plants/snake-plant.webp` | Sansevieria |
| `public/images/plants/fiddle-leaf-fig.webp` | Ficus lyrata |
| `public/images/plants/rubber-plant.webp` | Ficus elastica |
| `public/images/plants/calathea.webp` | Calathea orbifolia |
| `public/images/plants/boston-fern.webp` | Boston fern |
| `public/images/plants/pothos.webp` | Pothos (shot hanging/trailing) |
| `public/images/plants/bougainvillea.webp` | Bougainvillea in bract |
| `public/images/plants/philodendron.webp` | Philodendron hederaceum |
| `public/images/plants/peace-lily.webp` | Peace lily in flower |

## Swapping a file

1. Place the export next to the placeholder (e.g. `public/images/plants/monstera.webp`).
2. Update the path in the JSON (`src/content/plants.json` → `"image"`).
3. Delete the `.svg` placeholder once nothing references it.
4. `npm run build` — Zod + Next will catch anything missed.
