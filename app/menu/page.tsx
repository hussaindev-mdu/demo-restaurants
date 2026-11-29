import { CtaBand } from "@/components/sections/CtaBand";
import { FullMenu } from "@/components/sections/FullMenu";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta(
  "/menu/",
  "Menu",
  `The full ${siteConfig.name} menu: smashed burgers, crispy chicken, veg burgers, loaded fries, thick shakes, desserts and combos at ${siteConfig.area}.`,
);

export default function MenuPage() {
  return (
    <>
      <PageHeader
        label="The menu"
        title={<>Everything, <span className="text-amber">made to order.</span></>}
        intro="Burgers stacked the way they should be, plus the sides, shakes and desserts that belong next to them. Every item is marked veg or non-veg."
      />
      <FullMenu />
      <CtaBand label="Hungry already?" title="Order in a few taps." text="Swiggy, Zomato or straight from us on WhatsApp." href="/order" cta="Order now" />
    </>
  );
}
