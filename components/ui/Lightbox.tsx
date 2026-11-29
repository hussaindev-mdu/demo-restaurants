"use client";

import { asset } from "@/lib/base-path";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryImage } from "@/data/gallery";
import { DURATION, EASE } from "@/lib/motion";
import { ArrowLeft, ArrowRight, CloseIcon } from "./icons";

/** Accessible lightbox built on the native <dialog> (focus trap + Escape for free). */
export function Lightbox({
  images,
  index,
  onChange,
}: {
  images: GalleryImage[];
  index: number | null;
  onChange: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onChange(((index ?? 0) + 1) % images.length);
      if (e.key === "ArrowLeft") onChange(((index ?? 0) - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, images.length, onChange]);

  const img = index !== null ? images[index] : null;

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg/95 p-0 text-cream backdrop:bg-bg/80"
    >
      <div className="relative flex h-full w-full items-center justify-center p-4 md:p-16" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
        <AnimatePresence mode="wait">
          {img && (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE }}
              className="relative h-full w-full max-w-6xl"
            >
              <Image src={asset(img.src)} alt={img.alt} fill sizes="100vw" quality={90} className="object-contain" />
              <figcaption className="absolute inset-x-0 -bottom-2 translate-y-full text-center text-sm text-cream/60 md:-bottom-4">
                {img.alt} · {(index ?? 0) + 1} / {images.length}
              </figcaption>
            </motion.figure>
          )}
        </AnimatePresence>

        <button type="button" onClick={() => onChange(null)} aria-label="Close" className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-surface text-cream ring-1 ring-line hover:text-amber">
          <CloseIcon className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => onChange(((index ?? 0) - 1 + images.length) % images.length)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-surface text-cream ring-1 ring-line hover:text-amber md:left-6"
        >
          <ArrowLeft className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => onChange(((index ?? 0) + 1) % images.length)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-surface text-cream ring-1 ring-line hover:text-amber md:right-6"
        >
          <ArrowRight className="size-6" />
        </button>
      </div>
    </dialog>
  );
}
