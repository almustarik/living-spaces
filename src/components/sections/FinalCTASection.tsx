"use client";

import { useRef, useState } from "react";
import type { Site } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

/**
 * The closing argument. A pinned dark screen where a point of light grows
 * into sunrise while the site tells you to stop scrolling — followed by the
 * CTAs and a small seed-planting moment.
 */
export function FinalCTASection({ site }: { site: Site }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    if (reduced) {
      gsap.set(".fin-sun", { scale: 14, opacity: 0.55 });
      gsap.set(".fin-leaf", { xPercent: 0, yPercent: 0, opacity: 0.9 });
      gsap.set(".fin-line-1 span, .fin-line-2 span", { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: ".fin-stage",
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    // sunrise
    tl.fromTo(
      ".fin-sun",
      { scale: 0.12, opacity: 0.9 },
      { scale: 14, opacity: 0.55, duration: 3, ease: EASE.soft }
    );
    // leaves close in around the frame
    tl.fromTo(
      ".fin-leaf-l",
      { xPercent: -70, opacity: 0 },
      { xPercent: 0, opacity: 0.9, duration: 1.6 },
      0.8
    ).fromTo(
      ".fin-leaf-r",
      { xPercent: 70, opacity: 0 },
      { xPercent: 0, opacity: 0.9, duration: 1.6 },
      0.9
    );
    // the two statements
    tl.fromTo(
      ".fin-line-1 span",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.25, ease: EASE.out },
      1.2
    )
      .to(".fin-line-1", { opacity: 0, y: -40, duration: 0.8 }, 2.6)
      .fromTo(
        ".fin-line-2 span",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.25, ease: EASE.out },
        2.9
      );
  });

  return (
    <section
      ref={scope}
      id="studio"
      data-bg="#171a17"
      data-fg="#f1efe7"
      className="bg-charcoal text-offwhite"
      aria-label="Go outside and grow something"
    >
      {/* pinned sunrise stage */}
      <div className="fin-stage relative flex h-svh items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="fin-sun absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#f6dfa2_0%,#d9b07a_45%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="fin-leaf fin-leaf-l absolute -left-10 bottom-0 h-[70%] w-[38%] opacity-0"
          style={{
            backgroundImage: "url(/images/textures/leaf-shadow.svg)",
            backgroundSize: "cover",
            filter:
              "brightness(0) saturate(100%) invert(48%) sepia(12%) saturate(1100%) hue-rotate(60deg)",
          }}
        />
        <div
          aria-hidden="true"
          className="fin-leaf fin-leaf-r absolute -right-10 top-0 h-[70%] w-[38%] scale-x-[-1] opacity-0"
          style={{
            backgroundImage: "url(/images/textures/leaf-shadow.svg)",
            backgroundSize: "cover",
            filter:
              "brightness(0) saturate(100%) invert(48%) sepia(12%) saturate(1100%) hue-rotate(60deg)",
          }}
        />

        <div className="relative z-10 px-6 text-center">
          <p className="fin-line-1 display text-[11vw] leading-[0.95] sm:text-[7vw]">
            {site.finale.statement.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="fin-line-2 display absolute inset-x-0 top-0 text-[11vw] leading-[0.95] text-lime sm:text-[7vw]">
            {site.finale.secondStatement.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* CTAs + seed ritual */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-10 px-6 pb-36 pt-10 text-center">
        <p className="max-w-sm font-display text-xl italic text-offwhite/80">
          {site.finale.supporting}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Button href="mailto:studio@mossandmortar.com?subject=Design%20my%20space">
            {site.finale.primaryCta}
          </Button>
          <Button href="#plants" variant="outline" className="text-offwhite">
            {site.finale.secondaryCta}
          </Button>
        </div>
        <SeedPlanter action={site.finale.seedAction} message={site.finale.seedMessage} />
      </div>
    </section>
  );
}

/**
 * Plant a seed: a ~2.5s ritual — seed drops, stem rises, two leaves open,
 * one quiet sentence. Fully keyboard accessible; the message is announced
 * via aria-live.
 */
function SeedPlanter({ action, message }: { action: string; message: string }) {
  const [state, setState] = useState<"idle" | "growing" | "grown">("idle");
  const stage = useRef<SVGSVGElement>(null);

  const plant = () => {
    if (state !== "idle" || !stage.current) return;
    setState("growing");
    const q = gsap.utils.selector(stage.current);
    const stemEl = stage.current.querySelector<SVGPathElement>(".seed-stem")!;
    const stemLen = stemEl.getTotalLength();

    const tl = gsap.timeline({ onComplete: () => setState("grown") });
    tl.fromTo(
      q(".seed-dot"),
      { y: -110, opacity: 1 },
      { y: 0, opacity: 1, duration: 0.55, ease: "bounce.out" }
    )
      .to(q(".seed-dot"), { opacity: 0, duration: 0.25 }, "+=0.15")
      .fromTo(
        stemEl,
        { strokeDasharray: stemLen, strokeDashoffset: stemLen },
        { strokeDashoffset: 0, duration: 0.9, ease: EASE.soft },
        "<"
      )
      .fromTo(
        q(".seed-leaf"),
        { scale: 0, svgOrigin: "80 80" },
        { scale: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.12 },
        "-=0.25"
      );
  };

  return (
    <div className="mt-6 flex flex-col items-center gap-4" data-cursor="PLANT">
      <svg
        ref={stage}
        viewBox="0 0 160 150"
        className="h-36 w-40"
        aria-hidden="true"
      >
        {/* soil */}
        <ellipse cx="80" cy="132" rx="52" ry="12" fill="#4d3527" />
        <ellipse cx="80" cy="128" rx="44" ry="9" fill="#5d4232" />
        {/* seed */}
        <circle className="seed-dot" cx="80" cy="126" r="4" fill="#d9b07a" opacity="0" />
        {/* stem */}
        <path
          className="seed-stem"
          d="M 80 126 C 80 108 78 96 80 78"
          stroke="#8ca578"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
        {/* cotyledons */}
        <path
          className="seed-leaf"
          d="M 80 80 Q 56 74 48 54 Q 74 56 80 80 Z"
          fill="#8ca578"
          transform="scale(0)"
        />
        <path
          className="seed-leaf"
          d="M 80 80 Q 104 74 112 54 Q 86 56 80 80 Z"
          fill="#66815c"
          transform="scale(0)"
        />
      </svg>

      {state === "grown" ? (
        <p aria-live="polite" className="font-display text-lg italic text-lime">
          {message}
        </p>
      ) : (
        <button
          type="button"
          onClick={plant}
          disabled={state === "growing"}
          className="label min-h-11 rounded-full border border-offwhite/40 px-6 py-3 !text-[0.6rem] transition-colors hover:border-lime hover:text-lime disabled:opacity-60"
        >
          {action}
        </button>
      )}
    </div>
  );
}
