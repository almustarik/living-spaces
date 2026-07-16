"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { Site } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animation/TextReveal";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

const PARTICLES = [
  { left: "58%", top: "30%", size: 5, dur: 7 },
  { left: "66%", top: "48%", size: 3, dur: 9 },
  { left: "74%", top: "26%", size: 4, dur: 8 },
  { left: "81%", top: "55%", size: 3, dur: 10 },
  { left: "62%", top: "64%", size: 4, dur: 7.5 },
  { left: "88%", top: "38%", size: 5, dur: 8.5 },
];

export function HeroSection({ site }: { site: Site }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    const section = scope.current!;

    // intro: supporting copy + CTAs rise after the headline lands
    gsap.fromTo(
      ".hero-fade",
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1.1, ease: EASE.out, stagger: 0.12, delay: 1.1 }
    );

    gsap.fromTo(
      ".hero-curtain",
      { scaleY: 1 },
      { scaleY: 0, transformOrigin: "top center", duration: 1.35, ease: EASE.inOut }
    );

    gsap.fromTo(
      ".hero-image",
      { scale: 1.16 },
      { scale: 1.04, duration: 2.2, ease: EASE.out }
    );

    // scroll: the photograph drifts and the green breath settles over concrete
    gsap.to(".hero-image", {
      yPercent: 10,
      scale: 1.1,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
    });
    gsap.fromTo(
      ".hero-tint",
      { opacity: 0 },
      {
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      }
    );

    // dust motes in the window light
    gsap.utils.toArray<HTMLElement>(".hero-particle").forEach((p, i) => {
      gsap.to(p, {
        y: -30 - i * 6,
        x: i % 2 ? 14 : -12,
        opacity: 0.15,
        duration: 6 + i * 1.3,
        ease: EASE.soft,
        yoyo: true,
        repeat: -1,
      });
    });

    // warm light follows the pointer (desktop only, cheap transform)
    const light = section.querySelector<HTMLElement>(".hero-light");
    if (light && window.matchMedia("(pointer: fine)").matches) {
      const xTo = gsap.quickTo(light, "x", { duration: 1.4, ease: "power2.out" });
      const yTo = gsap.quickTo(light, "y", { duration: 1.4, ease: "power2.out" });
      const onMove = (e: MouseEvent) => {
        const r = section.getBoundingClientRect();
        xTo(e.clientX - r.width / 2);
        yTo(e.clientY - r.height / 2);
      };
      section.addEventListener("mousemove", onMove, { passive: true });
      return () => section.removeEventListener("mousemove", onMove);
    }
  });

  return (
    <section
      ref={scope}
      id="top"
      data-bg="#10140f"
      data-fg="#f1efe7"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-charcoal text-offwhite"
      aria-label="Introduction"
    >
      {/* scene */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/gardens/rooftop-path.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover object-[58%_50%] brightness-[0.58] contrast-[1.08] saturate-[0.88] sm:object-[54%_52%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10140f]/95 via-[#10140f]/62 to-[#10140f]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10140f]/90 via-transparent to-[#10140f]/35" />
        <div className="absolute inset-5 border border-offwhite/15 sm:inset-7" />
        {/* the first breath of green, opacity driven by scroll */}
        <div className="hero-tint absolute inset-0 bg-moss mix-blend-multiply" />
        {/* pointer-following warmth */}
        <div className="hero-light absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e4c98c] opacity-15 blur-3xl" />
        {/* dust motes */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="hero-particle absolute rounded-full bg-[#f7efdb] opacity-50"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          />
        ))}
        <div className="hero-curtain absolute inset-0 bg-[#10140f]" />
      </div>

      <div className="hero-fade absolute right-10 top-32 z-10 hidden border-l border-offwhite/25 pl-5 opacity-0 lg:block">
        {["Rooftop", "Balcony", "Interior"].map((item, index) => (
          <p key={item} className="route-kicker mb-4 flex gap-4 text-offwhite/60">
            <span className="text-lime">0{index + 1}</span>{item} gardening
          </p>
        ))}
      </div>

      {/* copy */}
      <div className="relative mx-auto w-full max-w-7xl px-8 pb-10 pt-28 sm:px-10 lg:px-14">
        <div className="hero-fade mb-7 flex items-center gap-4 opacity-0">
          <span className="h-px w-10 bg-lime" aria-hidden="true" />
          <p className="label text-offwhite/75">{site.hero.label}</p>
        </div>
        <TextReveal
          as="h1"
          trigger="load"
          delay={0.35}
          label={site.hero.headline.join(" ")}
          lines={site.hero.headline.map((line, index) =>
            index === site.hero.headline.length - 1 ? (
              <em key={line} className="font-normal text-lime">
                {line}
              </em>
            ) : (
              line
            )
          )}
          className="display max-w-6xl text-[clamp(3.2rem,15vw,5.4rem)] leading-[0.84] tracking-[-0.045em] sm:text-[clamp(4.6rem,10vw,8.6rem)] lg:text-[clamp(5.25rem,8vw,9rem)]"
        />
        <div className="mt-6 flex max-w-xl flex-col gap-5 sm:ml-[36%] lg:ml-[48%]">
          <p className="hero-fade max-w-lg text-base leading-relaxed text-offwhite/80 opacity-0 sm:text-lg">
            {site.hero.supporting}
          </p>
          <div className="hero-fade flex flex-wrap items-center gap-5 opacity-0">
            <Button href="mailto:studio@mossandmortar.com?subject=Book%20a%20Site%20Visit">
              {site.hero.primaryCta}
            </Button>
            <a
              href="#services"
              className="label flex min-h-11 items-center gap-3 !text-[0.65rem] text-offwhite/75 transition-colors hover:text-lime"
            >
              {site.hero.secondaryCta}
              <ArrowDown size={14} aria-hidden className="animate-bounce" />
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
