"use client";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Framer Motion respects the OS "reduce motion" setting site-wide (transforms off, fades kept). */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
