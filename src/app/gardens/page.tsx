import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gardens } from "@/lib/content";
import { RouteFrame } from "@/components/ui/RouteFrame";

export const metadata: Metadata = {
  title: "Space Index — MOSS & MORTAR",
  description: "Rooftop, balcony and interior plant spaces designed around climate and daily life in Dhaka.",
};

const cardShapes = [
  "md:col-span-7",
  "md:col-span-5 md:mt-28",
  "md:col-span-5",
  "md:col-span-7 md:mt-20",
  "md:col-span-7",
  "md:col-span-5 md:mt-28",
];

export default function GardensPage() {
  return (
    <RouteFrame>
      <main className="route-shell">
        <section className="editorial-grid relative overflow-hidden bg-charcoal px-6 pb-20 pt-36 text-offwhite sm:px-10 sm:pb-28 sm:pt-44">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex items-center justify-between border-b border-offwhite/20 pb-5">
              <p className="route-kicker text-lime">Space Index · 2024—26</p>
              <p className="display text-5xl italic text-offwhite/35">0{gardens.length}</p>
            </div>
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_24rem]">
              <h1 className="display max-w-5xl text-[clamp(5rem,14vw,12rem)] leading-[0.73]">
                Spaces that <em className="text-lime">breathe.</em>
              </h1>
              <div className="pb-3">
                <p className="text-lg leading-8 text-offwhite/68">
                  Rooftops, balconies and interiors designed as living climates—not styling added at the end.
                </p>
                <p className="route-kicker mt-8 text-offwhite/38">Dhaka · Exterior & interior work</p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative px-6 py-24 sm:px-10 sm:py-36">
          <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-24 md:grid-cols-12 md:gap-y-32">
            {gardens.map((garden, index) => (
              <Link
                key={garden.slug}
                href={`/gardens/${garden.slug}`}
                className={`group block ${cardShapes[index]}`}
              >
                <article>
                  <div className={`image-veil relative overflow-hidden bg-moss ${index % 2 ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
                    <Image
                      src={garden.coverImage}
                      alt={`${garden.title}, ${garden.category}`}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.055] group-hover:saturate-[1.08]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/20">
                      <span className="route-kicker flex h-28 w-28 scale-75 items-center justify-center rounded-full bg-lime text-charcoal opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                        Enter
                      </span>
                    </div>
                    <span className="display absolute left-5 top-4 text-6xl italic text-offwhite/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-[1fr_auto] gap-5 border-t border-charcoal/20 pt-5">
                    <div>
                      <p className="route-kicker text-charcoal/48">{garden.category} · {garden.location}</p>
                      <h2 className="display mt-3 text-5xl sm:text-6xl">{garden.title}</h2>
                      <p className="mt-4 max-w-xl leading-7 text-charcoal/62">{garden.description}</p>
                    </div>
                    <ArrowUpRight className="mt-1 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </RouteFrame>
  );
}
