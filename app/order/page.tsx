import { CtaBand } from "@/components/sections/CtaBand";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { OrderOnline } from "@/components/sections/OrderOnline";
import { SignaturePicks } from "@/components/sections/SignaturePicks";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta(
  "/order/",
  "Order Online",
  `Order ${siteConfig.name} burgers online on Swiggy, Zomato or WhatsApp. Burger delivery from ${siteConfig.area}.`,
);

export default function OrderPage() {
  return (
    <>
      <PageHeader
        label="Order online"
        title={<>Your order, <span className="text-amber">your way.</span></>}
        intro="Order through your favourite delivery app, or message us on WhatsApp to order direct."
      />
      <OrderOnline />
      <HowToOrder />
      <SignaturePicks />
      <CtaBand />
    </>
  );
}
