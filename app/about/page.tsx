import { CtaBand } from "@/components/sections/CtaBand";
import { Gallery } from "@/components/sections/Gallery";
import { IngredientsBand } from "@/components/sections/IngredientsBand";
import { OurStory } from "@/components/sections/OurStory";
import { Values } from "@/components/sections/Values";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta(
  "/about/",
  "Our Story",
  `Meet ${siteConfig.name}, the burger café at ${siteConfig.area}: fresh buns baked daily, hand-pressed patties and sauces made in-house.`,
);

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        title={<>Built <span className="text-amber">layer by layer.</span></>}
        intro={`${siteConfig.name} is a burger café at ${siteConfig.area}. We keep the menu short so we can make every part of it properly.`}
      />
      <OurStory />
      <Values />
      <IngredientsBand />
      <Gallery />
      <CtaBand label="Come say hello" title="Find us at the mall." text="Opening hours, directions and answers to common questions." href="/visit" cta="Plan your visit" />
    </>
  );
}
