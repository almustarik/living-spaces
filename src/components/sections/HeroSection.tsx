"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { Site } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animation/TextReveal";
import { GrowingVine } from "@/components/animation/GrowingVine";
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

    // scroll: image drifts, green breath settles over the concrete
    gsap.to(".hero-image", {
      yPercent: 10,
      scale: 1.06,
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

    // leaf shadows breathing across the wall
    gsap.to(".hero-shadow", {
      xPercent: 4,
      yPercent: -3,
      rotate: 1.5,
      duration: 14,
      ease: EASE.soft,
      yoyo: true,
      repeat: -1,
    });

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
      data-bg="#d8d3c8"
      data-fg="#171a17"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden"
      aria-label="Introduction"
    >
      {/* scene */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero/empty-space.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover"
        />
        {/* readability wash */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#d8d3c8]/90 via-[#d8d3c8]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#d8d3c8]/80 via-transparent to-transparent" />
        {/* the first breath of green, opacity driven by scroll */}
        <div className="hero-tint absolute inset-0 bg-moss mix-blend-multiply" />
        {/* drifting leaf shadows */}
        <div
          className="hero-shadow absolute -right-24 top-0 h-[70%] w-[55%] opacity-25 mix-blend-multiply"
          style={{
            backgroundImage: "url(/images/textures/leaf-shadow.svg)",
            backgroundSize: "cover",
          }}
        />
        {/* pointer-following warmth */}
        <div className="hero-light absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4e6c4] opacity-30 blur-3xl" />
        {/* dust motes */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="hero-particle absolute rounded-full bg-[#f7efdb] opacity-50"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          />
        ))}
      </div>

      {/* the vine that grows as you leave the hero */}
      <GrowingVine
        trigger="#top"
        className="absolute bottom-0 left-[4%] hidden h-[78vh] w-auto lg:block"
      />

      {/* copy */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10 lg:pb-20">
        <p className="hero-fade label mb-6 opacity-0">{site.hero.label}</p>
        <TextReveal
          as="h1"
          trigger="load"
          delay={0.35}
          label={site.hero.headline.join(" ")}
          lines={site.hero.headline}
          className="display text-[clamp(2.6rem,13vw,4.5rem)] leading-[0.92] sm:text-[clamp(3.4rem,10vw,7rem)] lg:text-[clamp(4rem,7vw,7.75rem)]"
        />
        <div className="mt-8 flex max-w-xl flex-col gap-6">
          <p className="hero-fade text-base leading-relaxed opacity-0 sm:text-lg">
            {site.hero.supporting}
          </p>
          <div className="hero-fade flex flex-wrap items-center gap-5 opacity-0">
            <Button href="#alive">{site.hero.primaryCta}</Button>
            <a
              href="#manifesto"
              className="label flex min-h-11 items-center gap-3 !text-[0.65rem]"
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
