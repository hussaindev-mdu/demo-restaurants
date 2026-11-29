"use client";

import { asset } from "@/lib/base-path";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery } from "@/data/gallery";

const SPAN: Record<string, string> = {
  big: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
};

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-labelledby="gallery-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeading id="gallery-title" label="Gallery" title="Come hungry." />

        <ul className="mt-12 grid grid-flow-dense auto-rows-[38vw] grid-cols-2 gap-3 md:mt-16 md:auto-rows-[15rem] md:grid-cols-4 md:gap-4">
          {gallery.map((img, i) => (
            <li key={img.src} className={SPAN[img.layout ?? ""] ?? ""}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-xl bg-surface"
                  aria-label={`Open photo: ${img.alt}`}
                >
                  <Image
                    src={asset(img.src)}
                    alt={img.alt}
                    fill
                    sizes={img.layout === "big" || img.layout === "wide" ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    quality={80}
                    className="object-cover transition-transform duration-[1400ms] ease-brand group-hover:scale-[1.05]"
                  />
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox images={gallery} index={open} onChange={setOpen} />
    </section>
  );
}
