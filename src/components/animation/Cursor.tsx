"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Custom cursor — a small ring that grows into a labelled disc over
 * elements carrying a `data-cursor="LABEL"` attribute.
 * Desktop / fine-pointer only; pointer-events are never intercepted.
 */
export function Cursor() {
  const reduced = useReducedMotion();
  const ring = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!enabled || reduced !== false || !ring.current) return;

    const el = ring.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (el.style.opacity !== "1") gsap.to(el, { opacity: 1, duration: 0.3 });
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const label = target?.dataset.cursor ?? "";
      if (labelRef.current) labelRef.current.textContent = label;
      gsap.to(el, {
        width: label ? 88 : 14,
        height: label ? 88 : 14,
        backgroundColor: label ? "rgba(56, 79, 54, 0.92)" : "rgba(23, 26, 23, 0)",
        borderColor: label ? "rgba(56, 79, 54, 0)" : "rgba(23, 26, 23, 0.55)",
        duration: 0.4,
        ease: "power3.out",
      });
    };

    const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.3 });

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, reduced]);

  if (!enabled || reduced !== false) return null;

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex h-[14px] w-[14px] items-center justify-center rounded-full border border-charcoal/55 opacity-0"
    >
      <span
        ref={labelRef}
        className="label select-none text-center text-[9px] leading-tight text-offwhite"
      />
    </div>
  );
}
