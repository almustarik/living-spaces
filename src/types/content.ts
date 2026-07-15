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
  manifesto: z.object({
    lines: z.array(z.object({ text: z.string(), accents: z.array(z.string()) })),
    supporting: z.string(),
  }),
  transformation: z.object({
    stages: z.array(z.object({ number: z.string(), label: z.string() })),
    finale: z.array(z.string()),
  }),
  showcase: z.object({ label: z.string(), title: z.string() }),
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
