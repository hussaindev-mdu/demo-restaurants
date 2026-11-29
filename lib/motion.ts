/** Shared motion language: smooth, slightly playful, never bouncy. */
export const EASE = [0.22, 1, 0.36, 1] as const; // soft "ease-out-quint"
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = { fast: 0.5, base: 0.7, slow: 0.9 } as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
};
