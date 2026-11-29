import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { history } from "@/data/history";
import { asset } from "@/lib/base-path";

/** Home-page teaser linking to /history. */
export function HistoryTeaser() {
  const picks = [history[0], history[3], history[6]];
  return (
    <section aria-labelledby="history-teaser-title" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="label">A short history</p>
          <h2 id="history-teaser-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            From a German port to <span className="text-amber">your plate.</span>
          </h2>
          <ul className="mt-10 space-y-6">
            {picks.map((h) => (
              <li key={h.title} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line pt-5">
                <span className="font-display text-lg font-bold text-amber">{h.era}</span>
                <span>
                  <span className="block font-display text-xl font-bold text-cream/92">{h.title}</span>
                  <span className="mt-1 line-clamp-2 block text-sm leading-relaxed">{h.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/history" variant="secondary" size="lg" className="mt-10">
            Read the full story
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
          <Image src={asset("/food/classic-cheeseburger.jpg")} alt="A classic cheeseburger" fill sizes="(min-width: 1024px) 40vw, 100vw" quality={80} className="object-cover" />
        </Reveal>
      </div>
    </section>
  );
}
