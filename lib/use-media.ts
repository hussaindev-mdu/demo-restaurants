"use client";
import { useSyncExternalStore } from "react";

/**
 * Hydration-safe media query hook. Server render (and the first client render)
 * use `serverValue`; the real value is applied immediately after hydration.
 */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
export const useIsMobile = () => useMediaQuery("(max-width: 767.98px)");

const noopSubscribe = () => () => {};
/** false during SSR + hydration, true afterwards (resolved in the same pass as the media queries). */
export const useHydrated = () => useSyncExternalStore(noopSubscribe, () => true, () => false);
