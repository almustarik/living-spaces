"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

interface TextRevealProps {
  /** Each entry renders as one masked line. */
  lines: ReactNode[];
  /** Accessible plain-text version of the content. */
  label: string;
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  /** "load" plays immediately, "scroll" plays when the element enters view. */
  trigger?: "load" | "scroll";
  delay?: number;
  stagger?: number;
}

/**
 * Line-masked text reveal. Lines slide up from behind an overflow mask —
 * the signature editorial move of the page. Screen readers get one clean
 * string via aria-label; the animated fragments are hidden from them.
 */
export function TextReveal({
  lines,
  label,
  as = "div",
  className,
  lineClassName,
  trigger = "scroll",
  delay = 0,
  stagger = 0.14,
}: TextRevealProps) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    const inner = gsap.utils.toArray<HTMLElement>(".line-inner");
    if (reduced) {
      gsap.set(inner, { yPercent: 0 });
      return;
    }
    gsap.set(inner, { yPercent: 110 });
    gsap.to(inner, {
      yPercent: 0,
      duration: 1.3,
      ease: EASE.expo,
      delay,
      stagger,
      ...(trigger === "scroll"
        ? { scrollTrigger: { trigger: scope.current, start: "top 82%" } }
        : {}),
    });
  });

  return createElement(
    as,
    { ref: scope, className, "aria-label": label },
    <span aria-hidden="true">
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className={cn("line-inner", lineClassName)}>{line}</span>
        </span>
      ))}
    </span>
  );
}
