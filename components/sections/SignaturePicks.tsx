import Link from "next/link";
import { asset } from "@/lib/base-path";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { VegMark } from "@/components/ui/VegMark";
import { ArrowRight } from "@/components/ui/icons";
import { featuredItems, formatPrice } from "@/data/menu";

/** Best-sellers: items with `featured: true` in /data/menu.ts. */
export function SignaturePicks() {
  const items = featuredItems();
  return (
    <section aria-labelledby="picks-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeading id="picks-title" label="Signature picks" title={<>The ones people<br className="hidden sm:block" /> come back for.</>} />

        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:mt-16 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {items.map((item, i) => (
            <li key={item.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <Reveal delay={i * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
                    <Image
                      src={asset(item.image!)}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 78vw"
                      quality={80}
                      className="object-cover transition-transform duration-[1400ms] ease-brand group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent" />
                    {item.tags?.length ? (
                      <div className="absolute left-3 top-3 flex gap-1.5">
                        {item.tags.map((t) => (
                          <span key={t} className="rounded-full bg-bg/80 p-0.5">
                            <Tag tag={t} />
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className="flex items-center gap-2.5 text-2xl font-bold leading-tight">
                      <VegMark veg={item.veg} />
                      {item.name}
                    </h3>
                    <span className="font-display text-xl font-bold text-amber">{formatPrice(item.price)}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                  <Link
                    href="/order"
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-amber transition-[opacity,transform] duration-500 ease-brand md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
                  >
                    Add to order <ArrowRight className="size-4" />
                    <span className="sr-only"> — {item.name}</span>
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
