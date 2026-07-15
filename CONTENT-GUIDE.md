# Content guide

The site is fully static. Content editors do not need a database or admin panel.

## Edit the service offer

The three core services, their inclusions, photography and enquiry links are managed in
`src/content/site.json` under `services`. Keep the offer focused on rooftop gardening,
balcony gardening and interior gardening so the homepage remains conversion-led.

## Add a space project

1. Copy an existing object in `src/content/gardens.json`.
2. Give it a unique `id` and `slug`.
3. Add the cover and gallery photographs under `public/images/gardens/`.
4. Use the public path in JSON, for example `/images/gardens/my-rooftop.jpg`.
5. Add three or more gallery images and four palette colours.

Rooftop, balcony and interior projects use the same format. The project index and
`/gardens/[slug]` case-study page are generated automatically.

## Add an ornamental plant

1. Copy an existing object in `src/content/plants.json`.
2. Give it a unique `slug`.
3. Add its photograph under `public/images/plants/`.
4. Fill in the care, environment, safety and display fields.

The catalogue, care filter and `/plants/[slug]` profile are generated automatically.

## Add a field note

Create a Markdown file in `src/content/journal/` with this front matter:

```md
---
title: Your article title
excerpt: One-sentence summary.
date: 2026-07-16
category: Design Method
readingTime: 5 min
coverImage: /images/gardens/example.jpg
---

Opening paragraph.

## Section heading

Article text.

> Optional pull quote.
```

The journal index and article route are generated automatically from the filename.

## Edit the rooftop climate study

The interactive time-of-day study is managed in `src/content/site.json` under `climateLab`.
Each scene controls its time, roof reading, recommended plants and visual atmosphere. Keep plant
slugs matched to an entry in `src/content/plants.json` so every recommendation remains clickable.

## Before publishing

- Keep image filenames lowercase and descriptive.
- Add every external photograph to `IMAGE-CREDITS.md`.
- Run the production build; invalid JSON content fails with a clear schema error.
