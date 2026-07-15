import { z } from "zod";

export const GardenSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  category: z.string(),
  location: z.string(),
  area: z.string(),
  description: z.string(),
  coverImage: z.string(),
  beforeImage: z.string(),
  afterImage: z.string(),
  featured: z.boolean(),
  layout: z.enum(["imageLeft", "imageRight", "overlay", "fullBleed"]),
  year: z.string(),
  mood: z.string(),
  intro: z.string(),
  challenge: z.string(),
  response: z.string(),
  gallery: z.array(z.string()).min(3),
  services: z.array(z.string()),
  plantsUsed: z.array(z.string()),
  facts: z.array(z.object({ label: z.string(), value: z.string() })),
  palette: z.array(z.string()).length(4),
});

export const PlantSchema = z.object({
  name: z.string(),
  scientificName: z.string(),
  slug: z.string(),
  image: z.string(),
  category: z.string(),
  sunlight: z.string(),
  watering: z.string(),
  difficulty: z.enum(["Easy", "Moderate", "Advanced"]),
  environment: z.array(z.string()),
  shortDescription: z.string(),
  longDescription: z.string(),
  nativeTo: z.string(),
  growth: z.string(),
  humidity: z.string(),
  temperature: z.string(),
  toxicity: z.string(),
  careTip: z.string(),
  displayUse: z.string(),
});

export const ProcessStepSchema = z.object({
  number: z.string(),
  title: z.string(),
  description: z.string(),
});

export const SiteSchema = z.object({
  brand: z.string(),
  tagline: z.string(),
  statement: z.string(),
  nav: z.array(z.object({ label: z.string(), href: z.string() })),
  cta: z.string(),
  hero: z.object({
    label: z.string(),
    headline: z.array(z.string()),
    supporting: z.string(),
    primaryCta: z.string(),
    secondaryCta: z.string(),
  }),
  services: z.object({
    label: z.string(),
    title: z.array(z.string()).length(2),
    supporting: z.string(),
    assurance: z.array(z.string()),
    items: z.array(
      z.object({
        number: z.string(),
        title: z.string(),
        subtitle: z.string(),
        description: z.string(),
        image: z.string(),
        deliverables: z.array(z.string()),
        href: z.string(),
      })
    ).length(3),
  }),
  manifesto: z.object({
    lines: z.array(z.object({ text: z.string(), accents: z.array(z.string()) })),
    supporting: z.string(),
  }),
  transformation: z.object({
    stages: z.array(z.object({ number: z.string(), label: z.string() })),
    finale: z.array(z.string()),
  }),
  climateLab: z.object({
    label: z.string(),
    title: z.string(),
    supporting: z.string(),
    image: z.string(),
    scenes: z.array(
      z.object({
        time: z.string(),
        label: z.string(),
        temperature: z.string(),
        sun: z.string(),
        wind: z.string(),
        note: z.string(),
        plants: z.array(z.object({ name: z.string(), slug: z.string() })),
        brightness: z.number(),
        saturation: z.number(),
        warmth: z.string(),
        overlayOpacity: z.number(),
        sunX: z.string(),
        sunY: z.string(),
        windDuration: z.number(),
      })
    ).min(2),
  }),
  interiors: z.object({
    label: z.string(),
    title: z.array(z.string()).length(2),
    supporting: z.string(),
  }),
  showcase: z.object({ label: z.string(), title: z.array(z.string()).length(2) }),
  plants: z.object({ label: z.string(), title: z.string(), supporting: z.string() }),
  process: z.object({ label: z.string(), title: z.string() }),
  finale: z.object({
    statement: z.array(z.string()),
    secondStatement: z.array(z.string()),
    supporting: z.string(),
    primaryCta: z.string(),
    secondaryCta: z.string(),
    seedAction: z.string(),
    seedMessage: z.string(),
  }),
  footer: z.object({
    description: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string() })),
    closing: z.string(),
    location: z.string(),
    backgroundWord: z.string(),
  }),
});

export type Garden = z.infer<typeof GardenSchema>;
export type Plant = z.infer<typeof PlantSchema>;
export type ProcessStep = z.infer<typeof ProcessStepSchema>;
export type Site = z.infer<typeof SiteSchema>;
