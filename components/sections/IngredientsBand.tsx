"use client";

import { asset } from "@/lib/base-path";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

/** Ingredient crops come from the hero's first frame (see scripts/make-placeholders.mjs). */
const INGREDIENTS = [
  { src: "/ingredients/bun.webp", name: "Brioche bun", word: "Toasted" },
  { src: "/ingredients/lettuce.webp", name: "Lettuce", word: "Crisp" },
  { src: "/ingredients/tomato.webp", name: "Tomato", word: "Fresh" },
  { src: "/ingredients/onion.webp", name: "Red onion", word: "Sharp" },
  { src: "/ingredients/pickles.webp", name: "Pickles", word: "Tangy" },
  { src: "/ingredients/cheese.webp", name: "Cheese", word: "Melted" },
  { src: "/ingredients/patty.webp", name: "Patty", word: "Seared" },
  { src: "/ingredients/bacon.webp", name: "Bacon", word: "Smoky" },
];

export function IngredientsBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section ref={ref} aria-labelledby="ingredients-title" className="relative overflow-hidden border-y border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="label">What goes in</p>
            <h2 id="ingredients-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl">
              Eight layers. <span className="text-cream/60">No shortcuts.</span>
            </h2>
          </div>
        </Reveal>
      </div>

      <ul className="mt-14 flex gap-3 overflow-x-auto px-5 pb-2 md:mt-20 md:grid md:grid-cols-8 md:gap-4 md:overflow-visible md:px-10">
        {INGREDIENTS.map((ing, i) => (
          <Tile key={ing.name} ing={ing} index={i} progress={scrollYProgress} still={!!reduce} />
        ))}
      </ul>
    </section>
  );
}

function Tile({
  ing,
  index,
  progress,
  still,
}: {
  ing: (typeof INGREDIENTS)[number];
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  // alternate drift directions + slightly different speeds for a gentle parallax
  const amp = (index % 2 === 0 ? 1 : -1) * (24 + (index % 3) * 10);
  const y = useTransform(progress, [0, 1], still ? [0, 0] : [amp, -amp]);

  return (
    <motion.li style={{ y }} className="w-[42vw] shrink-0 sm:w-[28vw] md:w-auto">
      <figure>
        <div className="relative aspect-[3/5] overflow-hidden rounded-xl bg-bg">
          <Image src={asset(ing.src)} alt={ing.name} fill sizes="(min-width: 768px) 12vw, 42vw" quality={80} className="object-cover" />
        </div>
        <figcaption className="mt-4">
          <span className="block font-display text-2xl font-extrabold text-cream/92 md:text-[clamp(1.1rem,1.7vw,1.75rem)]">{ing.word}</span>
          <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/60">{ing.name}</span>
        </figcaption>
      </figure>
    </motion.li>
  );
}
