import type { Garden } from "@/types/content";
import { GardenCard } from "@/components/garden/GardenCard";

/** Vertical editorial flow of showcase projects with alternating layouts. */
export function GardenGallery({ gardens }: { gardens: Garden[] }) {
  return (
    <div className="flex flex-col gap-24 sm:gap-36">
      {gardens.map((garden, i) => (
        <GardenCard key={garden.id} garden={garden} index={i} />
      ))}
    </div>
  );
}
