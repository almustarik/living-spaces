import sitesJson from "@/content/site.json";
import gardensJson from "@/content/gardens.json";
import plantsJson from "@/content/plants.json";
import processJson from "@/content/process.json";
import {
  GardenSchema,
  PlantSchema,
  ProcessStepSchema,
  SiteSchema,
  type Garden,
  type Plant,
  type ProcessStep,
  type Site,
} from "@/types/content";

// Validated once at module load — a malformed content file fails the build
// instead of silently rendering broken sections.
export const site: Site = SiteSchema.parse(sitesJson);
export const gardens: Garden[] = GardenSchema.array().parse(gardensJson);
export const plants: Plant[] = PlantSchema.array().parse(plantsJson);
export const processSteps: ProcessStep[] = ProcessStepSchema.array().parse(processJson);
