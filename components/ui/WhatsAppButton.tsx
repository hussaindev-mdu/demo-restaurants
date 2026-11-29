"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { DURATION, EASE } from "@/lib/motion";
import { whatsappLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";

/** Hidden during the first 30% of the hero, then fades in. Shown everywhere on pages without a hero. */
const HERO_THRESHOLD = 0.3;

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = document.getElementById("hero");
      if (!hero) return setVisible(true);
      const rect = hero.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, window.innerHeight);
      setVisible(-rect.top / scrollable >= HERO_THRESHOLD);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="group fixed bottom-24 right-4 z-40 md:bottom-8 md:right-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: DURATION.fast, ease: EASE }}
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgb(0_0_0/0.6),0_4px_12px_-4px_rgb(37_211_102/0.35)] transition-transform duration-500 ease-brand hover:scale-[1.08] focus-visible:scale-[1.08] md:size-16"
          >
            <WhatsAppIcon className="size-7 md:size-8" />
          </a>
          <span
            role="tooltip"
            className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-full bg-surface px-3.5 py-2 text-sm font-medium text-cream/90 opacity-0 shadow-lg ring-1 ring-line transition-[opacity,transform] duration-500 ease-brand group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 md:block"
          >
            Order on WhatsApp
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
