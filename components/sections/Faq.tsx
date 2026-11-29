import { Reveal } from "@/components/ui/Reveal";
import { FAQ_IS_PLACEHOLDER, faqs } from "@/data/faq";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="warm-surface relative py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal>
          <p className="label">Good to know</p>
          <h2 id="faq-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            Questions, answered.
          </h2>
          {FAQ_IS_PLACEHOLDER && (
            <p className="mt-6 w-fit rounded-lg border border-dashed border-amber/40 px-4 py-2 text-xs text-amber/90">
              Sample answers, to be confirmed.
            </p>
          )}
        </Reveal>
        <Reveal delay={0.1}>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl font-bold text-cream/92 marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full text-amber ring-1 ring-line transition-transform duration-500 ease-brand group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-12 text-base leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
