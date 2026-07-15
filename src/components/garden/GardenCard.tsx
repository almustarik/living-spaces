"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Garden } from "@/types/content";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

/** An architectural project plate: real photography, field data and one clear route. */
export function GardenCard({ garden, index }: { garden: Garden; index: number }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      ".project-image",
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.25,
        ease: EASE.inOut,
        scrollTrigger: { trigger: scope.current, start: "top 82%" },
      }
    );
    gsap.fromTo(
      ".project-meta > *",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: EASE.out,
        scrollTrigger: { trigger: scope.current, start: "top 72%" },
      }
    );
  });

  const number = String(index + 1).padStart(2, "0");
  const portrait = index % 4 === 1 || index % 4 === 2;

  return (
    <article ref={scope} className="group" data-cursor="VIEW PROJECT">
      <Link href={`/gardens/${garden.slug}`} className="block">
        <div
          className={`project-image relative overflow-hidden bg-moss ${
            portrait ? "aspect-[4/5]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={garden.coverImage}
            alt={`${garden.title}, ${garden.category.toLowerCase()} in ${garden.location}`}
            fill
            sizes="(min-width: 1024px) 62vw, (min-width: 768px) 55vw, 100vw"
            className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.045] group-hover:saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/15" />

          <div className="absolute left-5 top-5 flex items-center gap-3 text-offwhite sm:left-7 sm:top-7">
            <span className="route-kicker rounded-full border border-offwhite/35 bg-charcoal/15 px-4 py-3 backdrop-blur-md">
              {garden.category}
            </span>
            <span className="route-kicker hidden text-offwhite/70 sm:block">{garden.year}</span>
          </div>

          <span className="display absolute right-5 top-3 text-7xl italic text-offwhite/80 sm:right-7 sm:text-8xl" aria-hidden="true">
            {number}
          </span>

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 text-offwhite sm:inset-x-7 sm:bottom-7">
            <p className="max-w-xs text-sm leading-6 text-offwhite/76">{garden.mood}</p>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
              <ArrowUpRight size={19} />
            </span>
          </div>
        </div>

        <div className="project-meta grid gap-5 border-b border-charcoal/25 pb-8 pt-6 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="route-kicker text-charcoal/45">{garden.location} · {garden.area}</p>
            <h3 className="display mt-3 text-5xl text-charcoal transition-colors group-hover:text-moss sm:text-6xl">{garden.title}</h3>
          </div>
          <div className="max-w-sm sm:text-right">
            <p className="text-sm leading-6 text-charcoal/62">{garden.description}</p>
            <p className="route-kicker mt-5 text-moss">View full case study</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
