"use client";

/*
 * REVIEWS SLIDER
 * The reviews in /data/reviews.ts are PLACEHOLDERS. Replace them with real
 * customer reviews before launch (for example, copied with permission from the
 * café's Google reviews). Never invent reviews or ratings — this component
 * deliberately shows no star ratings.
 */

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { REVIEWS_ARE_PLACEHOLDER, reviews } from "@/data/reviews";
import { DURATION, EASE } from "@/lib/motion";

export function Reviews() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setState(([i]) => [(i + d + reviews.length) % reviews.length, d]);
  const review = reviews[index];

  return (
    <section aria-labelledby="reviews-title" className="warm-surface relative overflow-hidden py-24 md:py-36">
      <div className="container-x">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="label">Kind words</p>
            <h2 id="reviews-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
              What our guests say.
            </h2>
          </div>
          <div className="hidden gap-3 md:flex">
            <NavButton onClick={() => go(-1)} label="Previous review"><ArrowLeft className="size-5" /></NavButton>
            <NavButton onClick={() => go(1)} label="Next review"><ArrowRight className="size-5" /></NavButton>
          </div>
        </Reveal>

        {REVIEWS_ARE_PLACEHOLDER && (
          <p className="mt-6 w-fit rounded-lg border border-dashed border-amber/40 px-4 py-2 text-xs text-amber/90">
            Placeholder reviews: to be replaced with real customer reviews before launch.
          </p>
        )}

        <div className="relative mt-12 min-h-[16rem] md:mt-16 md:min-h-[14rem]" aria-roledescription="carousel" aria-label="Customer reviews">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${reviews.length}`}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: DURATION.base, ease: EASE }}
              className="max-w-4xl"
            >
              <span aria-hidden className="block font-display text-7xl leading-none text-amber">&ldquo;</span>
              <blockquote className="-mt-4 font-display text-2xl font-semibold leading-snug text-cream/90 md:text-4xl">
                {review.quote}
              </blockquote>
              <figcaption className="mt-8 text-sm">
                <span className="font-semibold text-cream/90">{review.name}</span>
                <span className="text-cream/60"> · {review.source}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="flex gap-2" role="group" aria-label="Choose review">
            {reviews.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setState([i, i > index ? 1 : -1])}
                aria-label={`Show review ${i + 1}`}
                aria-current={i === index}
                className="grid h-11 place-items-center px-1"
              >
                <span className={`block h-1 rounded-full transition-all duration-500 ease-brand ${i === index ? "w-10 bg-amber" : "w-5 bg-cream/20"}`} />
              </button>
            ))}
          </div>
          <div className="flex gap-3 md:hidden">
            <NavButton onClick={() => go(-1)} label="Previous review"><ArrowLeft className="size-5" /></NavButton>
            <NavButton onClick={() => go(1)} label="Next review"><ArrowRight className="size-5" /></NavButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function NavButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-12 place-items-center rounded-full text-cream ring-1 ring-line transition-colors duration-500 hover:text-amber hover:ring-amber/60"
    >
      {children}
    </button>
  );
}
