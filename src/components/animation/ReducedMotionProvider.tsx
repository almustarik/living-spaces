"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";

/**
 * `null` while unknown (first server/client render), then a boolean.
 * Components treat `null` as "don't animate yet" so nothing flashes.
 */
export const ReducedMotionContext = createContext<boolean | null>(null);

export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <ReducedMotionContext.Provider value={reduced}>{children}</ReducedMotionContext.Provider>
  );
}
