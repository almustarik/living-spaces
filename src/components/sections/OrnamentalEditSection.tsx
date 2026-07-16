import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Plant } from "@/types/content";

export function OrnamentalEditSection({ plants }: { plants: Plant[] }) {
  const [featured, ...specimens] = plants;
  if (!featured) return null;

  return (
    <section
      id="ornamentals"
      data-bg="#d8d1c2"
      data-fg="#171a17"
      className="editorial-grid bg-[#d8d1c2] px-4 py-24 text-charcoal sm:px-8 sm:py-36 lg:px-10 lg:py-40"
      aria-label="Selected ornamental plant collection"
    >
      <div className="mx-auto max-w-[1500px]">
        <header className="grid gap-8 border-t border-charcoal/25 pt-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="route-kicker text-moss">THE ORNAMENTAL EDIT · 01—05</p>
            <h2 className="display mt-6 text-[clamp(4.2rem,8vw,8rem)] leading-[0.78]">
              Plants are<br /><em className="text-moss">living material.</em>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-sm leading-7 text-charcoal/60">
              Sculptural foliage, flowering climbers and resilient forms selected for real rooftops, balconies and rooms.
            </p>
            <Link href="/plants" className="route-kicker mt-6 flex min-h-12 items-center gap-3 text-moss">
              Explore the plant index <ArrowUpRight size={16} />
            </Link>
          </div>
        </header>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.35fr_.9fr] lg:items-stretch">
          <PlantPlate plant={featured} number="01" featured />
          <div className="grid grid-cols-2 gap-5">
            {specimens.map((plant, index) => (
              <PlantPlate key={plant.slug} plant={plant} number={`0${index + 2}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlantPlate({ plant, number, featured = false }: { plant: Plant; number: string; featured?: boolean }) {
  return (
    <Link href={`/plants/${plant.slug}`} className="group block h-full" data-cursor="OPEN SPECIMEN">
      <article className="relative h-full overflow-hidden bg-moss">
        <div className={`relative h-full ${featured ? "min-h-[34rem] sm:min-h-[44rem]" : "min-h-[15rem] sm:min-h-[21rem]"}`}>
          <Image
            src={plant.image}
            alt={`${plant.name}, ${plant.scientificName}`}
            fill
            sizes={featured ? "(min-width: 1024px) 62vw, 100vw" : "(min-width: 1024px) 20vw, 50vw"}
            className="object-cover saturate-[0.82] transition duration-[1.4s] ease-out group-hover:scale-[1.055] group-hover:saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/82 via-transparent to-charcoal/12" />
          <span className={`display absolute right-4 top-3 italic text-offwhite/65 ${featured ? "text-7xl" : "text-5xl"}`}>{number}</span>
          <div className="absolute inset-x-5 bottom-5 text-offwhite sm:inset-x-6 sm:bottom-6">
            <p className="route-kicker text-lime">{plant.category}</p>
            <h3 className={`display mt-3 ${featured ? "text-6xl sm:text-8xl" : "text-3xl sm:text-4xl"}`}>{plant.name}</h3>
            <p className="mt-2 font-display text-lg italic text-offwhite/58">{plant.scientificName}</p>
          </div>
        </div>
      </article>
    </Link>
  );
}
