import type { Plant } from "@/types/content";

/**
 * A slow botanical-latin ticker dividing the section — pure CSS animation,
 * duplicated content hidden from assistive tech.
 */
export function PlantMarquee({ plants }: { plants: Plant[] }) {
  const names = plants.map((p) => p.scientificName);
  const row = (
    <span className="display flex shrink-0 items-center gap-10 pr-10 text-3xl italic opacity-30 sm:text-4xl">
      {names.map((name) => (
        <span key={name} className="flex items-center gap-10 whitespace-nowrap">
          {name}
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden py-8" aria-hidden="true">
      <div className="marquee flex w-max">
        {row}
        {row}
      </div>
      <style>{`
        .marquee { animation: marquee-scroll 60s linear infinite; }
        @keyframes marquee-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
      `}</style>
    </div>
  );
}
