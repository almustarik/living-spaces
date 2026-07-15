"use client";

import type { Garden } from "@/types/content";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { BeforeAfterReveal } from "@/components/garden/BeforeAfterReveal";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface GardenCardProps {
  garden: Garden;
  index: number;
}

/**
 * One showcase project. The layout variant comes from content, so the
 * rhythm of the page can be re-edited without touching components:
 * fullBleed (with before/after wipe), imageLeft, imageRight, overlay.
 */
export function GardenCard({ garden, index }: GardenCardProps) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      ".gc-meta > *",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      }
    );
    // oversized index number drifts slower than the content — depth
    gsap.fromTo(
      ".gc-number",
      { yPercent: 30 },
      {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  const number = String(index + 1).padStart(2, "0");

  const meta = (
    <div className="gc-meta relative z-10 flex flex-col gap-4">
      <p className="label opacity-70">
        {garden.category} · {garden.location}
      </p>
      <h3 className="display text-5xl sm:text-6xl">{garden.title}</h3>
      <p className="label !text-[0.6rem] opacity-60">{garden.area}</p>
      <p className="max-w-md text-base leading-relaxed opacity-80">
        {garden.description}
      </p>
    </div>
  );

  if (garden.layout === "fullBleed") {
    return (
      <article ref={scope} className="relative" data-cursor="VIEW SPACE">
        <BeforeAfterReveal
          beforeSrc={garden.beforeImage}
          afterSrc={garden.afterImage}
          alt={`${garden.title} — ${garden.category.toLowerCase()} in ${garden.location}`}
          className="h-[70vh] w-full sm:h-[85vh]"
        />
        <span
          aria-hidden="true"
          className="gc-number display pointer-events-none absolute -top-10 right-6 text-[22vw] italic leading-none text-charcoal/10 sm:text-[14vw] lg:right-10"
        >
          {number}
        </span>
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">{meta}</div>
      </article>
    );
  }

  if (garden.layout === "overlay") {
    return (
      <article
        ref={scope}
        className="relative overflow-hidden"
        data-cursor="VIEW SPACE"
      >
        <ImageReveal
          src={garden.coverImage}
          alt={`${garden.title} — ${garden.category.toLowerCase()} in ${garden.location}`}
          className="h-[80vh] w-full sm:h-svh"
          parallax={10}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-14 text-offwhite lg:px-10">
          <div className="mx-auto max-w-7xl">
            <span
              aria-hidden="true"
              className="gc-number display block text-[16vw] italic leading-none text-offwhite/15 sm:text-[10vw]"
            >
              {number}
            </span>
            {meta}
          </div>
        </div>
      </article>
    );
  }

  const imageFirst = garden.layout === "imageLeft";
  return (
    <article
      ref={scope}
      className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-16 lg:px-10"
      data-cursor="VIEW SPACE"
    >
      <div className={cn("relative", !imageFirst && "md:order-2")}>
        <ImageReveal
          src={garden.coverImage}
          alt={`${garden.title} — ${garden.category.toLowerCase()} in ${garden.location}`}
          className="aspect-[4/3] w-full sm:aspect-[3/2]"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <span
          aria-hidden="true"
          className={cn(
            "gc-number display pointer-events-none absolute -top-16 text-[10rem] italic leading-none text-charcoal/10",
            imageFirst ? "-right-4 lg:-right-14" : "-left-4 lg:-left-14"
          )}
        >
          {number}
        </span>
      </div>
      <div className={cn(!imageFirst && "md:order-1")}>{meta}</div>
    </article>
  );
}
