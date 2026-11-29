import { Contact } from "@/components/sections/Contact";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta(
  "/contact/",
  "Contact & Party Orders",
  `Contact ${siteConfig.name} for table reservations, party and bulk orders, catering and feedback.`,
);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title={<>Get in <span className="text-amber">touch.</span></>}
        intro="Reservations for groups, birthday and office parties, bulk orders, catering, or just feedback: we read everything."
      />
      <Contact />
    </>
  );
}
