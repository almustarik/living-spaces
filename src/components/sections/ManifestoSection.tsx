"use client";

import Image from "next/image";
import type { Site } from "@/types/content";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

export function ManifestoSection({ site }: { site: Site }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    if (reduced) return;

    gsap.fromTo(
      ".mani-frame",
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.5,
        ease: EASE.inOut,
        scrollTrigger: { trigger: scope.current, start: "top 72%" },
      }
    );

    gsap.fromTo(
      ".mani-frame img",
      { scale: 1.14, yPercent: -4 },
      {
        scale: 1.02,
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true },
      }
    );

    gsap.utils.toArray<HTMLElement>(".mani-line").forEach((line, index) => {
      gsap.fromTo(
        line,
        { opacity: 0.13, y: 34 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: line,
            start: `top ${88 - index * 2}%`,
            end: "top 46%",
            scrub: true,
          },
        }
      );
    });

    gsap.fromTo(
      ".mani-data > *",
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: EASE.out,
        scrollTrigger: { trigger: ".mani-data", start: "top 82%" },
      }
    );
  });

  return (
    <section
      ref={scope}
      id="manifesto"
      data-bg="#d8d1c2"
      data-fg="#171a17"
      className="editorial-grid relative overflow-hidden bg-[#d8d1c2] px-6 py-28 sm:py-40 lg:px-10 lg:py-48"
      aria-label="Our rooftop, balcony and interior garden design philosophy"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-center justify-between gap-5 border-y border-charcoal/25 py-5">
          <p className="route-kicker flex items-center gap-4 text-moss">
            <span className="h-2 w-2 rounded-full bg-moss" /> A NOTE FROM THE SOIL
          </p>
          <p className="route-kicker text-charcoal/42">Rooftops · Balconies · Interiors · Dhaka</p>
          <p className="route-kicker text-charcoal/42">Field statement / 001</p>
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <div className="mani-frame relative aspect-[4/5] overflow-hidden bg-moss">
              <Image
                src="/images/gardens/balcony-detail.jpg"
                alt="A real tropical balcony garden shaped by filtered light and layered planting"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-charcoal/10" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-8 text-offwhite">
                <div>
                  <p className="route-kicker text-lime">Uttara / 23.8759° N</p>
                  <p className="display mt-3 text-4xl">The Quiet Balcony</p>
                </div>
                <p className="display text-6xl italic text-offwhite/55">110</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-charcoal/56">
              We do not scatter pots and call it a garden. We read the space, compose a living system and make its care part of the design.
            </p>
          </div>

          <div>
            <h2 className="display text-[clamp(4.2rem,8vw,8.3rem)] leading-[0.8]">
              {site.manifesto.lines.map((line, index) => (
                <span key={index} className="mani-line block">
                  {line.text.split(" ").map((word, wordIndex) => (
                    <span
                      key={`${word}-${wordIndex}`}
                      className={line.accents.includes(word) ? "italic text-moss" : undefined}
                    >
                      {word}{" "}
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <p className="mt-14 max-w-xl border-l border-charcoal/30 pl-6 text-lg leading-8 text-charcoal/68 lg:ml-auto">
              {site.manifesto.supporting}
            </p>

            <div className="mani-data mt-16 grid border-l border-t border-charcoal/25 sm:grid-cols-3">
              {[
                ["01", "Light mapped", "Every useful hour considered"],
                ["02", "Space composed", "Plants and people together"],
                ["03", "Care designed", "Before installation begins"],
              ].map(([number, title, note]) => (
                <div key={number} className="min-h-44 border-b border-r border-charcoal/25 p-6">
                  <p className="display text-4xl italic text-moss">{number}</p>
                  <p className="route-kicker mt-7">{title}</p>
                  <p className="mt-3 text-xs leading-5 text-charcoal/50">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
