import { RestaurantJsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/hero/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { HistoryTeaser } from "@/components/sections/HistoryTeaser";
import { IngredientsBand } from "@/components/sections/IngredientsBand";
import { MenuSection } from "@/components/sections/MenuSection";
import { OrderOnline } from "@/components/sections/OrderOnline";
import { OurStory } from "@/components/sections/OurStory";
import { Reviews } from "@/components/sections/Reviews";
import { SignaturePicks } from "@/components/sections/SignaturePicks";
import { VisitUs } from "@/components/sections/VisitUs";

export default function Home() {
  return (
    <>
      <RestaurantJsonLd />
      <Hero />
      <SignaturePicks />
      <MenuSection />
      <IngredientsBand />
      <OurStory teaser />
      <HistoryTeaser />
      <Reviews />
      <OrderOnline />
      <VisitUs />
      <CtaBand />
    </>
  );
}
