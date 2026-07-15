"use client";

import type { ProcessStep, Site } from "@/types/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animation/TextReveal";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap, EASE } from "@/lib/gsap";

/**
 * Four steps joined by a root that grows through the section — horizontal
 * on desktop, vertical on mobile. Each stage sprouts a small branch and its
 * description as the root tip reaches it.
 */
export function ProcessSection({
  site,
  steps,
}: {
  site: Site;
  steps: ProcessStep[];
}) {
  const horizontal = useMediaQuery("(min-width: 768px)");

  const scope = useGSAPContext<HTMLElement>(
    ({ reduced }) => {
      if (reduced) {
        gsap.set(".proc-root", { scaleX: 1, scaleY: 1 });
        gsap.set(".proc-branch, .proc-body", { opacity: 1, scale: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: scope.current!.querySelector(".proc-grid"),
          start: "top 70%",
          end: horizontal ? "top 25%" : "bottom 60%",
          scrub: 0.8,
        },
      });

      tl.fromTo(
        ".proc-root",
        horizontal
          ? { scaleX: 0, transformOrigin: "left center" }
          : { scaleY: 0, transformOrigin: "center top" },
        horizontal ? { scaleX: 1, duration: 4 } : { scaleY: 1, duration: 4 }
      );

      steps.forEach((_, i) => {
        const at = (i + 0.5) / steps.length;
        tl.fromTo(
          `.proc-branch-${i}`,
          { scale: 0, transformOrigin: horizontal ? "top center" : "left center" },
          { scale: 1, duration: 0.4, ease: "back.out(1.8)" },
          at * 4
        ).fromTo(
          `.proc-body-${i}`,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.6, ease: EASE.out },
          at * 4 + 0.15
        );
      });
    },
    [horizontal]
  );

  return (
    <section
      ref={scope}
      id="process"
      data-bg="#38442f"
      data-fg="#f1efe7"
      className="px-6 py-28 sm:py-40 lg:px-10"
      aria-label="Our process"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>{site.process.label}</SectionLabel>
        <TextReveal
          as="h2"
          label={site.process.title}
          lines={[site.process.title]}
          className="display mt-6 text-5xl italic sm:text-7xl"
        />

        <div className="proc-grid relative mt-24 grid gap-14 md:grid-cols-4 md:gap-8">
          {/* the root */}
          <span
            aria-hidden="true"
            className="proc-root absolute bg-leaf/70 md:left-0 md:top-0 md:h-px md:w-full max-md:left-[7px] max-md:top-0 max-md:h-full max-md:w-px"
          />
          {steps.map((step, i) => (
            <div key={step.number} className="relative pl-8 md:pl-0 md:pt-10">
              {/* branch node */}
              <span
                aria-hidden="true"
                className={`proc-branch proc-branch-${i} absolute block bg-leaf/70 md:left-1 md:top-0 md:h-6 md:w-px max-md:left-[7px] max-md:top-2 max-md:h-px max-md:w-6`}
              />
              <span
                aria-hidden="true"
                className={`proc-branch proc-branch-${i} absolute h-2 w-2 rounded-full bg-lime md:left-0 md:top-6 max-md:left-[30px] max-md:top-[3px]`}
              />
              <div className={`proc-body proc-body-${i}`}>
                <p className="display text-2xl italic text-lime">{step.number}</p>
                <h3 className="label mt-3 !text-[0.7rem]">{step.title}</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-offwhite/75">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
