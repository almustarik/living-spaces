import type { Metadata } from "next";
import { plants } from "@/lib/content";
import { RouteFrame } from "@/components/ui/RouteFrame";
import { PlantCatalogue } from "@/components/plants/PlantCatalogue";

export const metadata: Metadata = {
  title: "Plant Index — MOSS & MORTAR",
  description: "An ornamental plant catalogue for exposed rooftops, sheltered balconies and interior rooms.",
};

export default function PlantsPage() {
  return (
    <RouteFrame>
      <main className="route-shell">
        <section className="editorial-grid relative overflow-hidden bg-[#182018] px-6 pb-20 pt-36 text-offwhite sm:px-10 sm:pb-28 sm:pt-44">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex items-center justify-between border-b border-offwhite/20 pb-5">
              <p className="route-kicker text-lime">The living index</p>
              <p className="route-kicker text-offwhite/45">Ornamental collection · 01—{String(plants.length).padStart(2, "0")}</p>
            </div>
            <div className="grid items-end gap-12 lg:grid-cols-[1fr_25rem]">
              <h1 className="display max-w-5xl text-[clamp(5rem,14vw,12rem)] leading-[0.72]">
                Meet the <em className="text-lime">residents.</em>
              </h1>
              <div className="pb-3">
                <p className="text-lg leading-8 text-offwhite/68">
                  Wind, window light, container depth and care—an honest field guide to the plants we use outside and in.
                </p>
                <p className="route-kicker mt-8 text-offwhite/38">Filter by care confidence below</p>
              </div>
            </div>
          </div>
        </section>
        <section className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <PlantCatalogue plants={plants} />
          </div>
        </section>
      </main>
    </RouteFrame>
  );
}
