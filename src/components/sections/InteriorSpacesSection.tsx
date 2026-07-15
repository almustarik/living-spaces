import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Garden, Site } from "@/types/content";

export function InteriorSpacesSection({ site, gardens }: { site: Site; gardens: Garden[] }) {
  const [primary, secondary] = gardens;
  if (!primary || !secondary) return null;

  return (
    <section
      id="interiors"
      data-bg="#c7bca9"
      data-fg="#171a17"
      className="relative overflow-hidden bg-[#c7bca9] px-4 py-24 text-charcoal sm:px-8 sm:py-36 lg:px-10 lg:py-44"
      aria-label="Plant-led interior design studies"
    >
      <div className="pointer-events-none absolute inset-0 editorial-grid opacity-45" />
      <div className="relative mx-auto max-w-[1500px]">
        <header className="grid gap-10 border-y border-charcoal/25 py-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="route-kicker text-moss">{site.interiors.label}</p>
            <h2 className="display mt-7 text-[clamp(4.2rem,8.5vw,9rem)] leading-[0.78]">
              {site.interiors.title[0]}<br />
              <em className="text-moss">{site.interiors.title[1]}</em>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-sm leading-7 text-charcoal/62">{site.interiors.supporting}</p>
            <Link href="/gardens" className="route-kicker mt-7 flex min-h-11 items-center gap-3 text-moss">
              See interior case studies <ArrowUpRight size={16} />
            </Link>
          </div>
        </header>

        <div className="mt-16 grid gap-5 lg:grid-cols-[1.55fr_.75fr] lg:items-end">
          <InteriorPlate garden={primary} number="01" large />
          <div className="grid gap-5">
            <div className="hidden border border-charcoal/25 p-5 lg:grid lg:grid-cols-3">
              {[
                ["01", "Window", "Light mapped first"],
                ["02", "Canopy", "Scale before quantity"],
                ["03", "Ritual", "Care designed in"],
              ].map(([number, title, note]) => (
                <div key={number} className="border-r border-charcoal/20 px-4 first:pl-0 last:border-r-0 last:pr-0">
                  <p className="display text-3xl italic text-moss">{number}</p>
                  <p className="route-kicker mt-5">{title}</p>
                  <p className="mt-2 text-[0.68rem] leading-5 text-charcoal/48">{note}</p>
                </div>
              ))}
            </div>
            <InteriorPlate garden={secondary} number="02" />
          </div>
        </div>
      </div>
    </section>
  );
}

function InteriorPlate({ garden, number, large = false }: { garden: Garden; number: string; large?: boolean }) {
  return (
    <Link href={`/gardens/${garden.slug}`} className="group block" data-cursor="ENTER THE ROOM">
      <article>
        <div className={`relative overflow-hidden bg-moss ${large ? "aspect-[5/4] lg:aspect-[16/11]" : "aspect-[4/5]"}`}>
          <Image
            src={garden.coverImage}
            alt={`${garden.title}, a plant-led interior in ${garden.location}`}
            fill
            sizes={large ? "(min-width: 1024px) 68vw, 100vw" : "(min-width: 1024px) 32vw, 100vw"}
            className="object-cover transition duration-[1.5s] ease-out group-hover:scale-[1.05] group-hover:saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/78 via-transparent to-charcoal/12" />
          <div className="interior-scan absolute inset-y-0 w-px bg-offwhite/55 opacity-0 group-hover:opacity-100" />
          <span className="display absolute right-5 top-4 text-7xl italic text-offwhite/72">{number}</span>
          <div className="absolute inset-x-5 bottom-5 text-offwhite sm:inset-x-7 sm:bottom-7">
            <p className="route-kicker text-lime">{garden.category} · {garden.area}</p>
            <div className="mt-4 flex items-end justify-between gap-6 border-t border-offwhite/35 pt-4">
              <div>
                <h3 className={`display ${large ? "text-5xl sm:text-7xl" : "text-5xl"}`}>{garden.title}</h3>
                <p className="mt-3 max-w-md text-xs leading-5 text-offwhite/65">{garden.mood}</p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
