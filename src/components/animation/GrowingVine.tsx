"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

interface GrowingVineProps {
  className?: string;
  /** Element (or selector) whose scroll progress drives the growth. */
  trigger?: string;
  /** Grow on scroll (scrubbed) or once on mount. */
  mode?: "scrub" | "auto";
  color?: string;
}

/**
 * An original hand-drawn vine path. The stem draws itself via
 * stroke-dashoffset while leaves unfurl at fixed points along the way —
 * positions are sampled from the live path with getPointAtLength so the
 * curve can be redrawn without repositioning anything by hand.
 */
const VINE_PATH =
  "M 20 640 C 60 560 10 500 70 440 C 130 380 90 330 140 290 C 200 240 160 180 230 150 C 290 125 280 80 350 60 C 410 42 430 30 480 20";

// fraction of total length where each leaf sits, alternating sides
const LEAF_STOPS = [0.12, 0.22, 0.34, 0.45, 0.57, 0.68, 0.79, 0.9];

export function GrowingVine({
  className,
  trigger,
  mode = "scrub",
  color = "var(--fern)",
}: GrowingVineProps) {
  const pathRef = useRef<SVGPathElement>(null);

  const scope = useGSAPContext<HTMLDivElement>(({ reduced }) => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    const leaves = gsap.utils.toArray<SVGGElement>(".vine-leaf");

    // place each leaf on the path, angled away from the stem
    leaves.forEach((el, i) => {
      const t = LEAF_STOPS[i];
      const p = path.getPointAtLength(length * t);
      const ahead = path.getPointAtLength(Math.min(length, length * t + 4));
      const angle = (Math.atan2(ahead.y - p.y, ahead.x - p.x) * 180) / Math.PI;
      const side = i % 2 === 0 ? -58 : 58;
      el.setAttribute(
        "transform",
        `translate(${p.x} ${p.y}) rotate(${angle + side})`
      );
    });

    if (reduced) {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 });
      gsap.set(".vine-leaf-inner", { scale: 1 });
      return;
    }

    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    gsap.set(".vine-leaf-inner", { scale: 0, transformOrigin: "0% 50%" });

    // resolve the trigger outside the gsap context so the selector is not
    // scoped to this component's subtree
    const triggerEl =
      (trigger ? document.querySelector<HTMLElement>(trigger) : null) ??
      scope.current!.closest("section") ??
      scope.current!;

    const tl = gsap.timeline(
      mode === "scrub"
        ? {
            scrollTrigger: {
              trigger: triggerEl,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        : { delay: 0.6 }
    );

    tl.to(path, {
      strokeDashoffset: 0,
      duration: 4,
      ease: mode === "scrub" ? "none" : EASE.soft,
    });
    leaves.forEach((_, i) => {
      tl.to(
        `.vine-leaf-${i} .vine-leaf-inner`,
        { scale: 1, duration: 0.55, ease: "back.out(1.6)" },
        LEAF_STOPS[i] * 4
      );
    });
  });

  return (
    <div ref={scope} className={cn("pointer-events-none", className)} aria-hidden="true">
      <svg viewBox="0 0 500 660" fill="none" className="h-full w-full">
        <path
          ref={pathRef}
          d={VINE_PATH}
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {LEAF_STOPS.map((_, i) => (
          <g key={i} className={`vine-leaf vine-leaf-${i}`}>
            <g className="vine-leaf-inner">
              <path
                d="M 0 0 Q 22 -16 46 -4 Q 24 14 0 0 Z"
                fill={color}
                opacity={0.9}
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
