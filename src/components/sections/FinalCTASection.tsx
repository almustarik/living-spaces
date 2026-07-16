import Image from "next/image";
import type { Site } from "@/types/content";
import { Button } from "@/components/ui/Button";

export function FinalCTASection({ site }: { site: Site }) {
  return (
    <section
      id="studio"
      data-bg="#171a17"
      data-fg="#f1efe7"
      className="relative flex min-h-[82svh] items-end overflow-hidden bg-charcoal px-6 py-16 text-offwhite sm:px-10 sm:py-20"
      aria-label="Book a garden design site visit"
    >
      <Image
        src="/images/gardens/terrace-evening.jpg"
        alt="A real planted terrace glowing in the evening"
        fill
        sizes="100vw"
        className="object-cover object-[58%_50%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/62 to-charcoal/20" />
      <div className="absolute inset-5 border border-offwhite/20 sm:inset-7" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1fr_23rem] lg:items-end">
        <div>
          <p className="route-kicker text-lime">START A PROJECT</p>
          <h2 className="display mt-6 max-w-5xl text-[clamp(4.5rem,10vw,9.5rem)] leading-[0.76]">
            {site.finale.statement[0]}<br />
            <em className="text-lime">{site.finale.statement[1]}</em>
          </h2>
        </div>
        <div className="border-t border-offwhite/30 pt-6">
          <p className="display text-3xl italic text-lime">{site.finale.secondStatement.join(" ")}</p>
          <p className="mt-5 text-sm leading-7 text-offwhite/68">{site.finale.supporting}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="mailto:studio@mossandmortar.com?subject=Book%20a%20Site%20Visit">
              {site.finale.primaryCta}
            </Button>
            <Button href="#services" variant="outline" className="text-offwhite">
              {site.finale.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
