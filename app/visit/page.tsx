import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { VisitUs } from "@/components/sections/VisitUs";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMeta } from "@/lib/page-meta";
import { fullAddress, siteConfig } from "@/lib/site-config";

export const metadata = pageMeta(
  "/visit/",
  "Visit Us",
  `${siteConfig.name} at ${siteConfig.area}: address, opening hours, directions and frequently asked questions.`,
);

export default function VisitPage() {
  return (
    <>
      <PageHeader label="Visit us" title={<>Pull up <span className="text-amber">a chair.</span></>} intro={fullAddress()} />
      <VisitUs />
      <Faq />
      <CtaBand />
    </>
  );
}
