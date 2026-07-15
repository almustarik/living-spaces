import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Garden, Site } from "@/types/content";
import { GardenGallery } from "@/components/garden/GardenGallery";

export function GardenShowcaseSection({ site, gardens }: { site: Site; gardens: Garden[] }) {
  return (
    <section
      id="spaces"
      data-bg="#ded9cc"
      data-fg="#171a17"
      className="editorial-grid bg-[#ded9cc] py-28 sm:py-40"
      aria-label="Selected rooftop, balcony and interior plant spaces"
    >
      <div className="mx-auto mb-20 max-w-7xl px-6 lg:mb-28 lg:px-10">
        <div className="grid gap-10 border-t border-charcoal/25 pt-6 lg:grid-cols-[13rem_1fr_19rem] lg:items-end">
          <div>
            <p className="route-kicker text-moss">{site.showcase.label}</p>
            <p className="display mt-5 text-6xl italic text-charcoal/28">
              01—{String(gardens.length).padStart(2, "0")}
            </p>
          </div>
          <h2 className="display max-w-4xl text-[clamp(4.5rem,9vw,9rem)] leading-[0.78]">
            {site.showcase.title[0]}<br /><em className="text-moss">{site.showcase.title[1]}</em>
          </h2>
          <div>
            <p className="text-sm leading-7 text-charcoal/62">
              Six real environments—rooftops, balconies and plant-led interiors—shaped around climate and how people actually live.
            </p>
            <Link href="/gardens" className="route-kicker mt-7 flex min-h-11 items-center gap-3 text-moss">
              View project index <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <GardenGallery gardens={gardens} />
    </section>
  );
}
