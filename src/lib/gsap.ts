import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Shared easing vocabulary — every animation on the page draws from this
 * small set so motion feels like one hand made it.
 */
export const EASE = {
  out: "power3.out",
  inOut: "power4.inOut",
  expo: "expo.out",
  soft: "sine.inOut",
} as const;

export { gsap, ScrollTrigger };
