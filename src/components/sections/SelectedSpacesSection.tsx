import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Garden } from "@/types/content";

export function SelectedSpacesSection({ gardens }: { gardens: Garden[] }) {
  return (
    <section
      id="work"
      data-bg="#141b14"
      data-fg="#f1efe7"
      className="bg-[#141b14] px-4 py-24 text-offwhite sm:px-8 sm:py-36 lg:px-10 lg:py-40"
      aria-label="Selected rooftop, balcony and interior projects"
    >
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-col gap-8 border-t border-offwhite/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="route-kicker text-lime">SELECTED WORK · 01—03</p>
            <h2 className="display mt-6 text-[clamp(4rem,8vw,8rem)] leading-[0.8]">
              Three spaces.<br /><em className="text-lime">Three climates.</em>
            </h2>
          </div>
          <Link href="/gardens" className="route-kicker flex min-h-12 items-center gap-3 text-lime">
            View all projects <ArrowUpRight size={16} />
          </Link>
        </header>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {gardens.map((garden, index) => (
            <Link
              key={garden.slug}
              href={`/gardens/${garden.slug}`}
              className={`group block ${index === 0 ? "lg:col-span-8 lg:row-span-2" : "lg:col-span-4"}`}
              data-cursor="VIEW PROJECT"
            >
              <article>
                <div className={`relative overflow-hidden bg-moss ${index === 0 ? "aspect-[4/3] lg:h-full lg:min-h-[720px]" : "aspect-[5/4]"}`}>
                  <Image
                    src={garden.coverImage}
                    alt={`${garden.title}, ${garden.category} in ${garden.location}`}
                    fill
                    sizes={index === 0 ? "(min-width: 1024px) 67vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                    className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.055] group-hover:saturate-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/82 via-transparent to-charcoal/15" />
                  <span className="display absolute right-5 top-3 text-6xl italic text-offwhite/65">0{index + 1}</span>
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="route-kicker text-lime">{garden.category}</p>
                    <h3 className={`display mt-4 ${index === 0 ? "text-6xl sm:text-8xl" : "text-5xl"}`}>{garden.title}</h3>
                    <div className="mt-5 flex items-center justify-between border-t border-offwhite/30 pt-4">
                      <p className="route-kicker text-offwhite/55">{garden.location}</p>
                      <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
