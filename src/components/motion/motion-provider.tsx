"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Applies reduced-motion handling globally so individual components don't
 * need to branch on `useReducedMotion()` — that pattern reads `window` on
 * the client but not on the server, which produces different initial
 * animation props (and therefore a hydration mismatch) between the two.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
