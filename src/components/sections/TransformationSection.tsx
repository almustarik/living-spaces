"use client";

import Image from "next/image";
import type { Site } from "@/types/content";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

/**
 * The centerpiece: a pinned, scroll-built transformation of an abandoned
 * rooftop into a living garden, staged as LIGHT → TEXTURE → GROWTH → LIFE.
 * Each stage is a separate transparent layer composited over the empty
 * scene and revealed by the scrubbed timeline, so the garden is literally
 * constructed around the viewer as they scroll.
 */
export function TransformationSection({ site }: { site: Site }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    const stageEls = gsap.utils.toArray<HTMLElement>(".tf-stage");

    if (reduced) {
      // static ending: the finished garden and the closing line
      gsap.set(".tf-alive", { opacity: 1, clipPath: "circle(150% at 50% 60%)" });
      gsap.set(".tf-finale", { opacity: 1, y: 0 });
      gsap.set(stageEls, { opacity: 1 });
      return;
    }

    const setStage = (active: number) => () =>
      stageEls.forEach((el, i) =>
        el.classList.toggle("tf-stage-active", i === active)
      );

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scope.current,
        start: "top top",
        end: "+=320%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    // 01 LIGHT — the sun finds the roof
    tl.call(setStage(0))
      .to(".tf-light", { opacity: 0.55, duration: 1.6 })
      .to(".tf-base", { filter: "saturate(1.06) brightness(1.05)", duration: 1.6 }, "<");

    // 02 TEXTURE — deck, planters, somewhere to sit
    tl.call(setStage(1), [], ">-0.2")
      .fromTo(".tf-deck", { opacity: 0, yPercent: 6 }, { opacity: 1, yPercent: 0, duration: 1.4 })
      .fromTo(
        ".tf-planters",
        { opacity: 0, yPercent: 4 },
        { opacity: 1, yPercent: 0, duration: 1.4 },
        "<0.5"
      );

    // 03 GROWTH — the green arrives, rising from its pots
    tl.call(setStage(2), [], ">-0.2").fromTo(
      ".tf-green",
      { opacity: 0, scaleY: 0.72, transformOrigin: "50% 88%" },
      { opacity: 1, scaleY: 1, duration: 2, ease: EASE.soft }
    );

    // 04 LIFE — golden hour floods in, the finished scene breathes
    tl.call(setStage(3), [], ">-0.2")
      .fromTo(
        ".tf-alive",
        { opacity: 0, clipPath: "circle(6% at 50% 60%)" },
        { opacity: 1, clipPath: "circle(150% at 50% 60%)", duration: 2.4 }
      )
      .fromTo(
        ".tf-particles span",
        { opacity: 0 },
        { opacity: 0.8, duration: 0.8, stagger: 0.06 },
        "<1"
      )
      .fromTo(
        ".tf-finale",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.4, ease: EASE.out },
        ">-0.4"
      );

    // idle drift for the particles, independent of scroll
    gsap.utils.toArray<HTMLElement>(".tf-particles span").forEach((p, i) => {
      gsap.to(p, {
        y: -24 - i * 4,
        x: i % 2 ? 10 : -10,
        duration: 5 + i,
        ease: EASE.soft,
        yoyo: true,
        repeat: -1,
      });
    });
  });

  return (
    <section
      ref={scope}
      id="alive"
      data-bg="#3f4a3c"
      data-fg="#f1efe7"
      className="relative h-svh overflow-hidden"
      aria-label="From empty to alive — a rooftop transformation"
    >
      {/* layered scene */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/gardens/transformation-empty.svg"
          alt=""
          fill
          sizes="100vw"
          className="tf-base object-cover"
        />
        <div className="tf-light absolute inset-0 bg-gradient-to-b from-[#f2d99b]/70 via-[#e8c97a]/30 to-transparent opacity-0" />
        <Image
          src="/images/gardens/overlay-deck.svg"
          alt=""
          fill
          sizes="100vw"
          className="tf-deck object-cover opacity-0"
        />
        <Image
          src="/images/gardens/overlay-planters.svg"
          alt=""
          fill
          sizes="100vw"
          className="tf-planters object-cover opacity-0"
        />
        <Image
          src="/images/gardens/overlay-green.svg"
          alt=""
          fill
          sizes="100vw"
          className="tf-green object-cover opacity-0"
        />
        <Image
          src="/images/gardens/transformation-alive.svg"
          alt="A rooftop garden alive with palms, planters and golden evening light"
          fill
          sizes="100vw"
          className="tf-alive object-cover opacity-0"
        />
        <div className="tf-particles absolute inset-0">
          {[18, 34, 52, 66, 78, 88].map((left, i) => (
            <span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-[#f7e9c0] opacity-0"
              style={{ left: `${left}%`, top: `${28 + ((i * 13) % 40)}%` }}
            />
          ))}
        </div>
        {/* legibility gradient for the stage rail + finale */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/45 via-transparent to-transparent" />
      </div>

      {/* stage rail */}
      <ol className="absolute left-6 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-6 text-offwhite lg:left-10">
        {site.transformation.stages.map((stage) => (
          <li
            key={stage.number}
            className="tf-stage flex items-baseline gap-3 opacity-40 transition-all duration-500 [&.tf-stage-active]:opacity-100 [&.tf-stage-active]:translate-x-2"
          >
            <span className="display text-2xl italic">{stage.number}</span>
            <span className="label !text-[0.6rem]">{stage.label}</span>
          </li>
        ))}
      </ol>

      {/* finale statement */}
      <div className="tf-finale absolute inset-x-0 bottom-16 z-10 px-6 text-center opacity-0">
        <p className="display mx-auto max-w-4xl text-4xl text-offwhite drop-shadow-[0_2px_16px_rgba(23,26,23,0.5)] sm:text-6xl">
          {site.transformation.finale[0]}
          <br />
          <em className="text-lime">{site.transformation.finale[1]}</em>
        </p>
      </div>
    </section>
  );
}
