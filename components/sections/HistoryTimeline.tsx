import { Reveal } from "@/components/ui/Reveal";
import { anatomy, history } from "@/data/history";

export function HistoryTimeline() {
  return (
    <section aria-label="Burger history timeline" className="relative py-20 md:py-32">
      <div className="container-x">
        <ol className="relative mx-auto max-w-4xl">
          {/* spine */}
          <span aria-hidden className="absolute bottom-2 left-[0.45rem] top-2 w-px bg-gradient-to-b from-amber/60 via-line to-transparent md:left-[10.5rem]" />
          {history.map((h, i) => (
            <li key={h.title} className="relative pb-14 pl-10 last:pb-0 md:pl-0">
              <Reveal delay={Math.min(i, 3) * 0.04} className="md:grid md:grid-cols-[9rem_1fr] md:gap-14">
                <p className="font-display text-lg font-bold text-amber md:pt-1 md:text-right md:text-xl">{h.era}</p>
                <div className="relative mt-2 md:mt-0">
                  <span aria-hidden className="absolute -left-10 top-2 size-3.5 rounded-full border-2 border-amber bg-bg md:-left-[2.45rem]" />
                  <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">{h.title}</h2>
                  <p className="mt-4 text-base leading-relaxed md:text-lg">{h.body}</p>
                  {h.note && <p className="mt-4 border-l-2 border-amber/60 pl-4 text-sm italic text-amber/90">{h.note}</p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BurgerAnatomy() {
  return (
    <section aria-labelledby="anatomy-title" className="warm-surface relative py-20 md:py-32">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="label">Anatomy of a great burger</p>
          <h2 id="anatomy-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            Every layer has a job.
          </h2>
        </Reveal>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {anatomy.map((a, i) => (
            <Reveal key={a.layer} delay={(i % 4) * 0.05} className="bg-surface p-7">
              <dt className="flex items-baseline gap-3 font-display text-2xl font-bold text-cream/92">
                <span className="text-sm text-amber tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {a.layer}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed">{a.text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
