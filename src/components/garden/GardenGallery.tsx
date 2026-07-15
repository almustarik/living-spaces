import type { Garden } from "@/types/content";
import { GardenCard } from "@/components/garden/GardenCard";

const placement = [
  "md:col-span-8",
  "md:col-span-4 md:mt-28",
  "md:col-span-4",
  "md:col-span-8 md:mt-20",
];

export function GardenGallery({ gardens }: { gardens: Garden[] }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-24 px-6 md:grid-cols-12 md:gap-y-32 lg:px-10">
      {gardens.map((garden, index) => (
        <div key={garden.id} className={placement[index % placement.length]}>
          <GardenCard garden={garden} index={index} />
        </div>
      ))}
    </div>
  );
}
