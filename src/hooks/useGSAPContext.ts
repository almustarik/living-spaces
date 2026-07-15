"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SetupFn = (ctx: { reduced: boolean }) => void | (() => void);

/**
 * Scoped GSAP setup with automatic cleanup.
 *
 * - Selectors inside `setup` are scoped to the returned ref.
 * - All tweens/ScrollTriggers created in `setup` are reverted on unmount.
 * - Waits until the motion preference is known, then passes it to `setup`
 *   so every animation can offer a static fallback in one place.
 */
export function useGSAPContext<T extends HTMLElement = HTMLDivElement>(
  setup: SetupFn,
  deps: unknown[] = []
): RefObject<T | null> {
  const scope = useRef<T>(null);
  const reduced = useReducedMotion();
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useLayoutEffect(() => {
    if (reduced === null || !scope.current) return;
    let teardown: void | (() => void);
    const ctx = gsap.context(() => {
      teardown = setupRef.current({ reduced });
    }, scope);
    return () => {
      if (typeof teardown === "function") teardown();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return scope;
}
