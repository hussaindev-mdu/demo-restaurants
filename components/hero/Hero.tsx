"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import { useHydrated, useIsMobile, usePrefersReducedMotion } from "@/lib/use-media";
import { HeroCanvas } from "./HeroCanvas";
import { HeroOverlays } from "./HeroOverlays";
import { HeroPoster } from "./HeroPoster";
import { StaticHero } from "./StaticHero";

/**
 * Scroll-scrubbed burger hero.
 * The section is 100vh + 250vh tall; the inner stage is pinned (sticky) while
 * the extra 250vh of scroll drives the frame index from first to last.
 */
export function Hero() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <StaticHero />;
  return <ScrollHero />;
}

function ScrollHero() {
  const ref = useRef<HTMLElement>(null);
  const mobile = useIsMobile();
  // Start the canvas only once the real viewport is known, so we never fetch the wrong frame set.
  const hydrated = useHydrated();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="hero" ref={ref} aria-label="Introduction" className="relative h-[350vh]">
      <div className="hero-stage sticky top-0 h-svh w-full overflow-hidden bg-bg">
        <HeroPoster />
        {hydrated && <HeroCanvas progress={scrollYProgress} mobile={mobile} />}
        <HeroOverlays progress={scrollYProgress} />
      </div>
    </section>
  );
}
