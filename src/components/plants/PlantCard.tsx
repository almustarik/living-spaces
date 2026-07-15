"use client";

import Image from "next/image";
import { useState } from "react";
import type { Plant } from "@/types/content";
import { PlantTooltip } from "@/components/plants/PlantTooltip";
import { cn } from "@/lib/utils";

const difficultyTone: Record<Plant["difficulty"], string> = {
  Easy: "bg-leaf/25 text-moss",
  Moderate: "bg-gold/30 text-soil",
  Advanced: "bg-soil/15 text-soil",
};

/**
 * A resident's casting card. The plant overflows its frame like a portrait
 * subject leaning out of the booth; care details open on hover, focus or
 * tap so no information is mouse-only.
 */
export function PlantCard({ plant, index }: { plant: Plant; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className="group relative w-[78vw] shrink-0 snap-center sm:w-[340px]"
      data-cursor="MEET ME"
    >
      {/* frame */}
      <div className="relative mt-24 rounded-t-[999px] rounded-b-lg bg-offwhite/70 px-6 pb-6 pt-40 shadow-[0_20px_50px_-30px_rgba(23,26,23,0.35)] transition-transform duration-500 group-hover:-translate-y-2">
        {/* plant leaning out of the top of the frame */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-56 -translate-x-1/2 transition-transform duration-700 ease-out group-hover:rotate-[2.5deg] group-hover:scale-[1.04]">
          {/* soft leaf shadow behind the plant */}
          <div className="absolute inset-x-4 bottom-2 top-10 rounded-full bg-moss/15 blur-2xl" />
          <Image
            src={plant.image}
            alt={`${plant.name} (${plant.scientificName})`}
            fill
            sizes="(min-width: 640px) 340px, 78vw"
            className="object-contain"
          />
        </div>

        <p className="label !text-[0.55rem] opacity-60">{plant.category}</p>
        <h3 className="display mt-2 text-3xl">{plant.name}</h3>
        <p className="font-display text-base italic opacity-60">
          {plant.scientificName}
        </p>
        <p className="mt-3 min-h-16 text-sm leading-relaxed opacity-80">
          {plant.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span
            className={cn(
              "label rounded-full px-3 py-1.5 !text-[0.55rem]",
              difficultyTone[plant.difficulty]
            )}
          >
            {plant.difficulty}
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`plant-care-${plant.slug}`}
            onClick={() => setOpen((v) => !v)}
            className="label min-h-11 px-2 !text-[0.55rem] underline decoration-fern underline-offset-4"
          >
            Care notes
          </button>
        </div>

        {/* care panel — open on tap, hover or keyboard focus */}
        <div
          id={`plant-care-${plant.slug}`}
          className={cn(
            "grid transition-all duration-500 ease-out",
            open
              ? "mt-4 grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 group-focus-within:mt-4 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100"
          )}
        >
          <div className="overflow-hidden">
            <PlantTooltip plant={plant} />
          </div>
        </div>

        <span
          aria-hidden="true"
          className="display absolute right-5 top-5 text-xl italic opacity-30"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}
