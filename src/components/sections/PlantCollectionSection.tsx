import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Plant, Site } from "@/types/content";
import { PlantCard } from "@/components/plants/PlantCard";

export function PlantCollectionSection({ site, plants }: { site: Site; plants: Plant[] }) {
  return (
    <section
      id="plants"
      data-bg="#141b14"
      data-fg="#f1efe7"
      className="editorial-grid overflow-hidden bg-[#141b14] py-28 text-offwhite sm:py-40"
      aria-label="Ornamental plants for rooftops, balconies and interiors"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 border-t border-offwhite/20 pt-6 lg:grid-cols-[13rem_1fr_20rem] lg:items-end">
          <div>
            <p className="route-kicker text-lime">{site.plants.label}</p>
            <p className="display mt-5 text-6xl italic text-offwhite/20">08</p>
          </div>
          <h2 className="display max-w-4xl text-[clamp(4.5rem,9vw,9rem)] leading-[0.78]">
            Species for<br /><em className="text-lime">sky & shelter.</em>
          </h2>
          <div>
            <p className="text-sm leading-7 text-offwhite/58">{site.plants.supporting}</p>
            <Link href="/plants" className="route-kicker mt-7 flex min-h-11 items-center gap-3 text-lime">
              Open complete plant index <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-x-6 gap-y-20 md:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {plants.map((plant, index) => (
            <div
              key={plant.slug}
              className={index === 0 ? "lg:col-span-2 lg:row-span-2" : index === 5 ? "lg:col-span-2" : ""}
            >
              <PlantCard plant={plant} index={index} featured={index === 0 || index === 5} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
