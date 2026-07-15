"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Plant } from "@/types/content";

export function PlantCatalogue({ plants }: { plants: Plant[] }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Easy", "Moderate", "Advanced"];
  const visible = useMemo(
    () => filter === "All" ? plants : plants.filter((plant) => plant.difficulty === filter),
    [filter, plants]
  );

  return (
    <div>
      <div className="mb-16 flex flex-wrap gap-2 border-y border-charcoal/20 py-5">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`route-kicker min-h-11 rounded-full px-5 transition ${filter === item ? "bg-charcoal text-offwhite" : "border border-charcoal/20 hover:border-charcoal"}`}
          >
            {item}
          </button>
        ))}
        <p className="route-kicker ml-auto self-center text-charcoal/42">{String(visible.length).padStart(2, "0")} specimens</p>
      </div>

      <div className="grid gap-x-6 gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((plant, index) => (
          <Link key={plant.slug} href={`/plants/${plant.slug}`} className="group block">
            <article>
              <div className={`relative overflow-hidden bg-moss ${index % 3 === 1 ? "aspect-[3/5]" : "aspect-[3/4]"}`}>
                <Image src={plant.image} alt={plant.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-[1.2s] group-hover:scale-[1.06]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent px-5 pb-5 pt-24 text-offwhite">
                  <p className="route-kicker text-offwhite/58">{String(index + 1).padStart(2, "0")} · {plant.difficulty}</p>
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-5 border-t border-charcoal/20 pt-4">
                <div>
                  <h2 className="display text-4xl">{plant.name}</h2>
                  <p className="mt-2 font-display text-lg italic text-charcoal/54">{plant.scientificName}</p>
                </div>
                <ArrowUpRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
