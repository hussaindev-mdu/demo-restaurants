"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { findItem, formatPrice } from "@/data/menu";
import { DURATION } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";
import { HeroPoster } from "./HeroPoster";

/** prefers-reduced-motion: the finished burger with simple fades, no scrubbing. */
export function StaticHero() {
  const signature = findItem(siteConfig.signatureItemId);
  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: DURATION.slow, delay },
  });

  return (
    <section id="hero" aria-label="Introduction" className="relative">
      <div className="hero-stage relative h-svh min-h-[36rem] w-full overflow-hidden bg-bg">
        <motion.div {...fade(0)} className="absolute inset-0">
          <HeroPoster variant="finished" alt={signature ? `${signature.name}, our signature burger` : ""} />
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-bg/90 via-bg/50 to-transparent md:block" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-bg via-bg/85 to-transparent md:hidden" />

        <div className="absolute inset-x-0 bottom-0 px-6 pb-28 text-center md:inset-y-0 md:right-auto md:flex md:w-[44%] md:items-center md:pb-0 md:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] md:text-left lg:w-[38%]">
          <div>
            <motion.p {...fade(0.1)} className="label">
              {siteConfig.city} · Since {siteConfig.since}
            </motion.p>
            <motion.h1 {...fade(0.2)} className="mt-3 text-[clamp(3.5rem,9vw,8rem)] font-extrabold leading-[0.85] md:mt-5">
              {siteConfig.name}
            </motion.h1>
            <motion.p {...fade(0.3)} className="mt-3 font-display text-xl font-semibold text-cream/80 md:mt-5 md:text-3xl">
              {siteConfig.tagline}
            </motion.p>
            {signature && (
              <motion.p {...fade(0.4)} className="mt-4 text-sm md:text-base">
                Signature: <span className="text-cream/90">{signature.name}</span>{" "}
                <span className="font-semibold text-amber">{formatPrice(signature.price)}</span>
              </motion.p>
            )}
            <motion.div {...fade(0.5)} className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8 md:justify-start">
              <ButtonLink href="/order" size="lg">
                Order now
              </ButtonLink>
              <ButtonLink href="/menu" size="lg" variant="secondary">
                View menu
              </ButtonLink>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
