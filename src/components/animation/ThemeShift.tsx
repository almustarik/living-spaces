"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * The page-wide "coming alive" arc: every section declares its palette via
 * data-bg / data-fg, and this component tweens the CSS variables that the
 * body reads, so concrete slowly gives way to moss as you travel down.
 * With reduced motion the variables still change — instantly, per section.
 */
export function ThemeShift() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced === null) return;
    const root = document.documentElement;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-bg]")
    );

    const apply = (bg: string, fg: string, instant: boolean) => {
      gsap.to(root, {
        "--page-bg": bg,
        "--page-fg": fg,
        duration: instant ? 0 : 0.9,
        ease: "sine.inOut",
        overwrite: "auto",
      });
    };

    const triggers = sections.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onEnter: () => apply(el.dataset.bg!, el.dataset.fg!, reduced),
        onEnterBack: () => apply(el.dataset.bg!, el.dataset.fg!, reduced),
      })
    );

    return () => triggers.forEach((t) => t.kill());
  }, [reduced]);

  return null;
}
