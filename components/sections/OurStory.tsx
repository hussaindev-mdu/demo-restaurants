import { asset } from "@/lib/base-path";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

/** `teaser` adds a link to the full /about page (used on the home page). */
export function OurStory({ teaser = false }: { teaser?: boolean }) {
  return (
    <section id="story" aria-labelledby="story-title" className="relative py-24 md:py-36">
      <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
            {/* PLACEHOLDER photo — replace /public/food/team.jpg with a real photo of the team or café */}
            <Image src={asset("/food/team.jpg")} alt="The Delight team (placeholder photo)" fill sizes="(min-width: 768px) 45vw, 100vw" quality={80} className="object-cover" />
          </div>
          <p className="absolute -bottom-5 right-5 rounded-full bg-amber px-5 py-2.5 font-display text-sm font-bold text-bg md:-right-6">
            Since {siteConfig.since}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label">Our story</p>
          <h2 id="story-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            It started with one <span className="text-amber">really good</span> burger.
          </h2>
          {/* PLACEHOLDER story — replace with the café's real story */}
          <div className="mt-7 space-y-5 text-base leading-relaxed md:text-lg">
            <p>
              <strong className="font-semibold text-amber/90">[PLACEHOLDER]</strong> Tell the founding story here: who started {siteConfig.name}, why, and what
              they wanted to do differently. Two or three short paragraphs is plenty.
            </p>
            <p>
              <strong className="font-semibold text-amber/90">[PLACEHOLDER]</strong> Then describe what makes the food special: where the ingredients
              come from, what&rsquo;s made in-house, and the little details regulars love.
            </p>
            <p>
              <strong className="font-semibold text-amber/90">[PLACEHOLDER]</strong> Close with an invitation to visit {siteConfig.area}.
            </p>
          </div>
          {teaser && (
            <ButtonLink href="/about" variant="secondary" size="lg" className="mt-9">
              More about us
            </ButtonLink>
          )}
        </Reveal>
      </div>
    </section>
  );
}
