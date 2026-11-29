import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { VegMark } from "@/components/ui/VegMark";
import { MENU_IS_PLACEHOLDER, formatPrice, menu } from "@/data/menu";
import { asset } from "@/lib/base-path";

/** Every category on one page (good for browsing and for search engines). */
export function FullMenu() {
  return (
    <div className="relative">
      <nav aria-label="Menu categories" className="sticky top-16 z-30 border-b border-line bg-bg/95">
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {menu.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-semibold text-cream/75 ring-1 ring-inset ring-line transition-colors duration-500 hover:text-amber hover:ring-amber/60">
                {c.label}
              </a>
            </li>
          ))}
          <li className="ml-auto hidden items-center gap-4 pl-4 text-xs text-cream/60 md:flex">
            <span className="flex items-center gap-2"><VegMark veg /> Veg</span>
            <span className="flex items-center gap-2"><VegMark veg={false} /> Non-veg</span>
          </li>
        </ul>
      </nav>

      <div className="container-x py-16 md:py-24">
        {MENU_IS_PLACEHOLDER && (
          <p className="mb-12 w-fit rounded-lg border border-dashed border-amber/40 px-4 py-2 text-xs text-amber/90">
            Sample menu: items and prices are placeholders, to be confirmed.
          </p>
        )}
        <div className="space-y-24">
          {menu.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-36">
              <Reveal>
                <h2 id={`${c.id}-title`} className="text-4xl font-extrabold md:text-5xl">{c.label}</h2>
              </Reveal>
              <ul className="mt-8 grid gap-x-14 md:grid-cols-2">
                {c.items.map((item) => (
                  <li key={item.id} className="flex gap-5 border-b border-line py-6">
                    {item.image && (
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface md:size-24">
                        <Image src={asset(item.image)} alt="" fill sizes="96px" quality={70} className="object-cover" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3">
                        <VegMark veg={item.veg} className="translate-y-0.5 self-start" />
                        <h3 className="font-display text-xl font-bold text-cream/92">{item.name}</h3>
                        <span aria-hidden className="mx-1 flex-1 translate-y-[-4px] border-b border-dotted border-cream/20" />
                        <span className="font-display text-lg font-bold text-amber">{formatPrice(item.price)}</span>
                      </div>
                      <p className="mt-2 pl-7 text-sm leading-relaxed">{item.description}</p>
                      {item.tags?.length ? (
                        <div className="mt-3 flex gap-1.5 pl-7">
                          {item.tags.map((t) => (
                            <Tag key={t} tag={t} />
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
