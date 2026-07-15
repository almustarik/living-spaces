import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Droplets, SunMedium } from "lucide-react";
import type { Plant } from "@/types/content";

/** A botanical specification plate for plants used on rooftops and balconies. */
export function PlantCard({ plant, index, featured = false }: { plant: Plant; index: number; featured?: boolean }) {
  return (
    <article className="group h-full border-t border-offwhite/20 pt-4" data-cursor="OPEN DOSSIER">
      <Link href={`/plants/${plant.slug}`} className="flex h-full flex-col">
        <div className={`relative overflow-hidden bg-[#263326] ${featured ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
          <Image
            src={plant.image}
            alt={`${plant.name} (${plant.scientificName})`}
            fill
            sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover transition duration-[1.3s] ease-out group-hover:scale-[1.055] group-hover:saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/88 via-transparent to-charcoal/12" />

          <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-4 text-offwhite">
            <span className="route-kicker rounded-full border border-offwhite/25 bg-charcoal/15 px-4 py-3 backdrop-blur-md">
              {plant.difficulty} care
            </span>
            <span className="display text-5xl italic text-offwhite/75">{String(index + 1).padStart(2, "0")}</span>
          </div>

          <div className="absolute inset-x-5 bottom-5 text-offwhite sm:inset-x-6 sm:bottom-6">
            <p className="route-kicker text-lime">{plant.category}</p>
            <h3 className={`display mt-3 ${featured ? "text-6xl sm:text-7xl" : "text-5xl"}`}>{plant.name}</h3>
            <p className="mt-2 font-display text-xl italic text-offwhite/60">{plant.scientificName}</p>
          </div>

          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-lime p-6 text-charcoal transition-transform duration-700 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
            <p className="route-kicker">Roof / balcony field note</p>
            <p className="mt-4 text-sm leading-6">{plant.displayUse}</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col border-b border-offwhite/20 pb-7 pt-5 text-offwhite">
          <div className="grid grid-cols-2 gap-4 text-xs text-offwhite/58">
            <p className="flex items-start gap-2"><SunMedium size={14} className="mt-0.5 shrink-0 text-lime" />{plant.sunlight}</p>
            <p className="flex items-start gap-2"><Droplets size={14} className="mt-0.5 shrink-0 text-lime" />{plant.watering}</p>
          </div>
          <div className="mt-6 flex items-center justify-between gap-5">
            <p className="route-kicker text-offwhite/42">{plant.environment.join(" · ")}</p>
            <ArrowUpRight size={17} className="shrink-0 text-lime transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </Link>
    </article>
  );
}
