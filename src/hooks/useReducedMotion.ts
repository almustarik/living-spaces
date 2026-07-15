"use client";

import { useContext } from "react";
import { ReducedMotionContext } from "@/components/animation/ReducedMotionProvider";

/**
 * Returns the user's motion preference.
 * `null` = not yet known (pre-hydration), `true` = reduce motion.
 */
export function useReducedMotion(): boolean | null {
  return useContext(ReducedMotionContext);
}
