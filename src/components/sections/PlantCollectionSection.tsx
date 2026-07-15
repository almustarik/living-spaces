"use client";

import type { Plant, Site } from "@/types/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animation/TextReveal";
import { PlantCard } from "@/components/plants/PlantCard";
import { PlantMarquee } from "@/components/plants/PlantMarquee";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * The botanical casting catalogue. On desktop the gallery is pinned and
 * pans horizontally as you scroll; on touch/small screens (and reduced
 * motion) it is a native swipe carousel with scroll snapping.
 */
export function PlantCollectionSection({
  site,
  plants,
}: {
  site: Site;
  plants: Plant[];
}) {
  const desktop = useMediaQuery("(min-width: 1024px)");

  const scope = useGSAPContext<HTMLElement>(
    ({ reduced }) => {
      if (reduced || !desktop) return;
      const track = scope.current?.querySelector<HTMLElement>(".plant-track");
      const stage = scope.current?.querySelector<HTMLElement>(".plant-stage");
      if (!track || !stage) return;

      gsap.to(track, {
        x: () => -(track.scrollWidth - stage.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${track.scrollWidth - stage.clientWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    [desktop, plants.length]
  );

  return (
    <section
      ref={scope}
      id="plants"
      data-bg="#e4e2d4"
      data-fg="#171a17"
      className="py-28 sm:py-36"
      aria-label="Ornamental plant collection"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionLabel>{site.plants.label}</SectionLabel>
        <TextReveal
          as="h2"
          label={site.plants.title}
          lines={[site.plants.title]}
          className="display mt-6 text-5xl sm:text-7xl lg:text-8xl"
        />
        <p className="mt-6 max-w-md font-display text-xl italic opacity-70">
          {site.plants.supporting}
        </p>
      </div>

      <PlantMarquee plants={plants} />

      <div className={cn("plant-stage", desktop && "flex h-svh items-center overflow-hidden")}>
        <ul
          className={cn(
            "plant-track flex gap-8 px-6 lg:px-10",
            !desktop && "snap-x snap-mandatory overflow-x-auto pb-8 [scrollbar-width:thin]"
          )}
        >
          {plants.map((plant, i) => (
            <li key={plant.slug} className="flex shrink-0">
              <PlantCard plant={plant} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
