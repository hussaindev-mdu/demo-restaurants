"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { VegMark } from "@/components/ui/VegMark";
import { MENU_IS_PLACEHOLDER, formatPrice, menu } from "@/data/menu";
import { DURATION, EASE } from "@/lib/motion";

export function MenuSection() {
  const [active, setActive] = useState(menu[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = menu.find((c) => c.id === active) ?? menu[0];

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = menu.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(menu[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="menu" aria-labelledby="menu-title" className="warm-surface relative py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="menu-title" label="The menu" title="Everything, made to order." />
          <p className="flex items-center gap-4 text-sm text-cream/60">
            <span className="flex items-center gap-2"><VegMark veg /> Veg</span>
            <span className="flex items-center gap-2"><VegMark veg={false} /> Non-veg</span>
          </p>
        </div>

        {MENU_IS_PLACEHOLDER && (
          <p className="mt-8 w-fit rounded-lg border border-dashed border-amber/40 px-4 py-2 text-xs text-amber/90">
            Sample menu: items and prices are placeholders, to be confirmed.
          </p>
        )}

        <div
          role="tablist"
          aria-label="Menu categories"
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0"
        >
          {menu.map((c, i) => {
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={selected}
                aria-controls={`panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(c.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={[
                  "relative h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors duration-500 ease-brand",
                  selected ? "text-bg" : "text-cream/70 hover:text-cream",
                ].join(" ")}
              >
                {selected && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 rounded-full bg-amber"
                    transition={{ duration: DURATION.fast, ease: EASE }}
                  />
                )}
                {!selected && <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-line" />}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 min-h-[28rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category.id}
              role="tabpanel"
              id={`panel-${category.id}`}
              aria-labelledby={`tab-${category.id}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: DURATION.fast, ease: EASE }}
            >
              <ul className="grid gap-x-14 md:grid-cols-2">
              {category.items.map((item) => (
                <li key={item.id} className="border-b border-line py-6">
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
                </li>
              ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <ButtonLink href="/menu" variant="secondary" size="lg" className="mt-12">
          See the full menu
        </ButtonLink>
      </div>
    </section>
  );
}
