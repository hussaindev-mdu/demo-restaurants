import { CtaBand } from "@/components/sections/CtaBand";
import { BurgerAnatomy, HistoryTimeline } from "@/components/sections/HistoryTimeline";
import { PageHeader } from "@/components/ui/PageHeader";
import { HISTORY_INTRO } from "@/data/history";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/history/",
  "A Short History of the Burger",
  "From the Hamburg steak to the cheeseburger, fast-food chains and India's aloo tikki and paneer burgers: a short, honest history of the hamburger.",
);

export default function HistoryPage() {
  return (
    <>
      <PageHeader label="Burger history" title={<>From Hamburg <span className="text-amber">to here.</span></>} intro={HISTORY_INTRO} />
      <HistoryTimeline />
      <BurgerAnatomy />
      <CtaBand label="History lesson over" title="Now taste it." text="See how we stack ours." href="/menu" cta="View the menu" />
    </>
  );
}
