"use client";

import Image from "next/image";
import type { Site } from "@/types/content";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

export function TransformationSection({ site }: { site: Site }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    const stages = gsap.utils.toArray<HTMLElement>(".tf-stage");

    if (reduced) {
      gsap.set(".tf-alive", { opacity: 1, scale: 1, filter: "saturate(1.05) brightness(.88)", clipPath: "inset(0%)" });
      gsap.set(".tf-finale", { opacity: 1, y: 0 });
      gsap.set(".tf-progress", { scaleX: 1 });
      return;
    }

    const setStage = (active: number) => () => {
      stages.forEach((stage, index) => stage.classList.toggle("tf-stage-active", index === active));
    };

    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scope.current,
        start: "top top",
        end: "+=360%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    timeline.fromTo(".tf-progress", { scaleX: 0 }, { scaleX: 1, duration: 8.2 }, 0);
    timeline.call(setStage(0), [], 0).fromTo(
      ".tf-alive",
      {
        opacity: 0.22,
        scale: 1.2,
        filter: "saturate(.55) brightness(.68)",
        clipPath: "inset(12% 41% 12% 41%)",
      },
      {
        opacity: 0.78,
        scale: 1.14,
        filter: "saturate(.72) brightness(.76)",
        clipPath: "inset(10% 33% 10% 33%)",
        duration: 1.8,
      }
    );
    timeline.to(".tf-base", { filter: "grayscale(.75) brightness(.48)", scale: 1.04, duration: 1.8 }, "<");
    timeline.to(".tf-sunread", { opacity: 1, duration: 0.8 }, "<.4");

    timeline.call(setStage(1), [], ">-.15").to(".tf-alive", {
      clipPath: "inset(7% 24% 7% 24%)",
      filter: "saturate(.86) brightness(.8)",
      scale: 1.1,
      duration: 1.8,
    });
    timeline.to(".tf-grid", { opacity: 0.22, duration: 1.1 }, "<");

    timeline.call(setStage(2), [], ">-.15").to(".tf-alive", {
      clipPath: "inset(3% 9% 3% 9%)",
      filter: "saturate(1) brightness(.85)",
      scale: 1.045,
      duration: 2,
      ease: EASE.soft,
    });

    timeline.call(setStage(3), [], ">-.15").to(".tf-alive", {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      filter: "saturate(1.06) brightness(.88)",
      scale: 1,
      duration: 2.4,
      ease: EASE.soft,
    });
    timeline.to(".tf-grid", { opacity: 0, duration: 1 }, "<.5");
    timeline.fromTo(".tf-finale", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE.out }, ">-.3");
  });

  return (
    <section
      ref={scope}
      id="alive"
      data-bg="#111711"
      data-fg="#f1efe7"
      className="relative h-svh overflow-hidden bg-[#111711] text-offwhite"
      aria-label="A real rooftop transformed from exposed slab to planted garden"
      data-cursor="SCROLL THE STUDY"
    >
      <div className="absolute inset-3 overflow-hidden border border-offwhite/20 sm:inset-6">
        <Image
          src="/images/gardens/empty-rooftop.jpg"
          alt=""
          fill
          sizes="100vw"
          className="tf-base object-cover brightness-[0.58] grayscale-[0.45]"
        />
        <Image
          src="/images/gardens/rooftop-path.jpg"
          alt=""
          fill
          sizes="100vw"
          className="tf-alive object-cover object-[62%_55%] opacity-0 sm:object-[54%_58%]"
        />
        <div
          className="tf-grid absolute inset-0 opacity-0"
          style={{
            backgroundImage: "linear-gradient(rgba(241,239,231,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(241,239,231,.22) 1px,transparent 1px)",
            backgroundSize: "min(8vw,96px) min(8vw,96px)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/82 via-transparent to-charcoal/38" />
      </div>

      <div className="absolute inset-x-6 top-24 z-10 flex items-start justify-between gap-6 sm:inset-x-10 sm:top-24">
        <div className="max-w-xl border-l border-lime pl-5">
          <p className="route-kicker text-lime">REAL SPACES · REAL PLANTS · NO RENDERS</p>
          <p className="display mt-3 text-3xl sm:text-5xl">From exposed slab<br /><em>to a climate of its own.</em></p>
        </div>
        <div className="hidden grid-cols-2 gap-x-8 gap-y-3 text-right sm:grid">
          <p className="route-kicker text-offwhite/40">Site</p><p className="route-kicker">Dhanmondi / Roof 08</p>
          <p className="route-kicker text-offwhite/40">Exposure</p><p className="route-kicker">West / High wind</p>
          <p className="route-kicker text-offwhite/40">Status</p><p className="route-kicker text-lime">Built / Growing</p>
        </div>
      </div>

      <div className="tf-sunread absolute left-6 top-[42%] z-10 hidden opacity-0 sm:left-10 sm:block">
        <p className="display text-6xl italic">7.2h</p>
        <p className="route-kicker mt-2 text-offwhite/55">Direct sun / dry season</p>
      </div>

      <div className="tf-finale absolute inset-x-6 bottom-48 z-10 opacity-0 sm:bottom-40">
        <p className="display ml-auto max-w-3xl text-right text-5xl drop-shadow-[0_4px_30px_rgba(0,0,0,.5)] sm:text-7xl lg:text-8xl">
          {site.transformation.finale[0]}<br /><em className="text-lime">{site.transformation.finale[1]}</em>
        </p>
      </div>

      <div className="absolute inset-x-6 bottom-24 z-10 sm:inset-x-10 sm:bottom-10">
        <div className="relative h-px bg-offwhite/25">
          <div className="tf-progress absolute inset-y-0 left-0 w-full origin-left bg-lime" />
        </div>
        <ol className="mt-5 grid grid-cols-4 gap-2">
          {site.transformation.stages.map((stage) => (
            <li key={stage.number} className="tf-stage border-l border-offwhite/20 pl-3 opacity-38 transition-all duration-500 [&.tf-stage-active]:border-lime [&.tf-stage-active]:opacity-100 sm:pl-4">
              <span className="display block text-2xl italic sm:text-3xl">{stage.number}</span>
              <span className="route-kicker mt-1 hidden text-offwhite/72 sm:block">{stage.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
