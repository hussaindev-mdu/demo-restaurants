"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { VegMark } from "@/components/ui/VegMark";
import { findItem, formatPrice } from "@/data/menu";
import { DURATION, EASE } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";
import { STAGES } from "./frames";

type Stage = "intro" | "build" | "finish";
const stageAt = (p: number): Stage => (p < STAGES.intro[1] ? "intro" : p < STAGES.build[1] ? "build" : "finish");

/** Fade length at each edge of a stage's range. */
const F = 0.06;

/**
 * Three overlays, each fading in/out over its scroll range.
 * Desktop: left third of the frame (burger stays centre).
 * Mobile: below the burger.
 */
export function HeroOverlays({ progress }: { progress: MotionValue<number> }) {
  const [stage, setStage] = useState<Stage>("intro");
  useMotionValueEvent(progress, "change", (p) => setStage(stageAt(p)));

  const [, introEnd] = STAGES.intro;
  const [buildStart, buildEnd] = STAGES.build;
  const [finishStart] = STAGES.finish;

  const introOpacity = useTransform(progress, [0, introEnd - F, introEnd], [1, 1, 0]);
  const introY = useTransform(progress, [0, introEnd], [0, -48]);

  const buildOpacity = useTransform(progress, [buildStart, buildStart + F, buildEnd - F, buildEnd], [0, 1, 1, 0]);
  const buildY = useTransform(progress, [buildStart, buildStart + F, buildEnd - F, buildEnd], [36, 0, 0, -36]);

  const finishOpacity = useTransform(progress, [finishStart, finishStart + F, 1], [0, 1, 1]);
  const finishY = useTransform(progress, [finishStart, finishStart + F], [36, 0]);

  const cueOpacity = useTransform(progress, [0, 0.06], [1, 0]);

  const signature = findItem(siteConfig.signatureItemId);

  return (
    <>
      {/* legibility scrims — plain gradients of the background colour, no blur */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-bg/90 via-bg/50 to-transparent md:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-bg via-bg/85 to-transparent md:hidden" />

      <Panel active={stage === "intro"} opacity={introOpacity} y={introY}>
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}
        >
          <Item>
            <p className="label">
              {siteConfig.city} · Since {siteConfig.since}
            </p>
          </Item>
          <Item>
            <h1 className="mt-3 text-[clamp(3.5rem,9vw,8rem)] font-extrabold leading-[0.85] md:mt-5">{siteConfig.name}</h1>
          </Item>
          <Item>
            <p className="mt-3 font-display text-xl font-semibold text-cream/80 md:mt-5 md:text-3xl">{siteConfig.tagline}</p>
          </Item>
          <Item>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-9 md:justify-start">
              <ButtonLink href="/order" size="lg">
                Order now
              </ButtonLink>
              <ButtonLink href="/menu" size="lg" variant="secondary">
                View menu
              </ButtonLink>
            </div>
          </Item>
        </motion.div>
      </Panel>

      <Panel active={stage === "build"} opacity={buildOpacity} y={buildY}>
        <p className="label">Layer by layer</p>
        <h2 className="mt-4 text-[clamp(2.25rem,5.5vw,4.75rem)] font-extrabold leading-[0.92]">
          Fresh ingredients. <span className="text-amber">Stacked with care.</span>
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg">
          Buns baked fresh every morning, patties hand-pressed to order and every sauce made in our own kitchen.
        </p>
      </Panel>

      {signature && (
        <Panel active={stage === "finish"} opacity={finishOpacity} y={finishY}>
          <p className="label flex items-center justify-center gap-2 md:justify-start">
            <VegMark veg={signature.veg} /> Our signature
          </p>
          <h2 className="mt-4 text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-[0.9]">{signature.name}</h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed md:mx-0 md:text-lg">{signature.description}</p>
          <div className="mt-6 flex items-center justify-center gap-5 md:mt-8 md:justify-start">
            <span className="font-display text-4xl font-bold text-amber md:text-5xl">{formatPrice(signature.price)}</span>
            <ButtonLink href="/order" size="lg">
              Order now
            </ButtonLink>
          </div>
        </Panel>
      )}

      <motion.div
        aria-hidden
        style={{ opacity: cueOpacity }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-cream/60">Scroll to build</span>
        <span className="relative block h-10 w-px overflow-hidden bg-cream/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_1.8s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-amber" />
        </span>
      </motion.div>
    </>
  );
}

function Item({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

function Panel({
  active,
  opacity,
  y,
  children,
}: {
  active: boolean;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
  children: ReactNode;
}) {
  return (
    <motion.div
      style={{ opacity, y }}
      inert={!active}
      aria-hidden={!active}
      className={[
        "absolute flex",
        // mobile: below the burger, centred
        "inset-x-0 bottom-0 px-6 pb-28 text-center",
        // desktop: left third, vertically centred
        "md:inset-y-0 md:right-auto md:w-[44%] md:items-center md:pb-0 md:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] md:pr-6 md:text-left lg:w-[38%]",
        active ? "" : "pointer-events-none",
      ].join(" ")}
    >
      <div className="w-full">{children}</div>
    </motion.div>
  );
}
