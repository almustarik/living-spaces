import { Droplets, Sun, Sprout } from "lucide-react";
import type { Plant } from "@/types/content";

/** Care details revealed when a resident is greeted. */
export function PlantTooltip({ plant }: { plant: Plant }) {
  return (
    <dl className="flex flex-col gap-2.5 text-[0.8rem] leading-snug">
      <div className="flex items-center gap-2.5">
        <dt className="sr-only">Sunlight</dt>
        <Sun size={13} aria-hidden className="shrink-0 opacity-60" />
        <dd>{plant.sunlight}</dd>
      </div>
      <div className="flex items-center gap-2.5">
        <dt className="sr-only">Watering</dt>
        <Droplets size={13} aria-hidden className="shrink-0 opacity-60" />
        <dd>{plant.watering}</dd>
      </div>
      <div className="flex items-center gap-2.5">
        <dt className="sr-only">Environment</dt>
        <Sprout size={13} aria-hidden className="shrink-0 opacity-60" />
        <dd>{plant.environment.join(" · ")}</dd>
      </div>
    </dl>
  );
}
