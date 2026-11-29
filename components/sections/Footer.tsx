import Link from "next/link";
import { InstagramIcon } from "@/components/ui/icons";
import { formatTime, fullAddress, siteConfig, telLink } from "@/lib/site-config";

/** Summarise hours: "Mon–Thu 11 AM – 11 PM" style groups. */
function hoursSummary() {
  const groups: { from: string; to: string; label: string }[] = [];
  for (const h of siteConfig.hours) {
    const label = "closed" in h ? "Closed" : `${formatTime(h.open)} – ${formatTime(h.close)}`;
    const last = groups.at(-1);
    if (last && last.label === label) last.to = h.day;
    else groups.push({ from: h.day, to: h.day, label });
  }
  const short = (d: string) => d.slice(0, 3);
  return groups.map((g) => `${short(g.from)}${g.from !== g.to ? `–${short(g.to)}` : ""}: ${g.label}`);
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line pb-28 pt-20 md:pb-12">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-5xl font-extrabold text-cream/92">
              {siteConfig.name}
              <span className="text-amber">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm">{siteConfig.tagline}</p>
          </div>
          <div>
            <h2 className="label">Find us</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed">{fullAddress()}</address>
          </div>
          <div>
            <h2 className="label">Hours</h2>
            <ul className="mt-4 space-y-1 text-sm">
              {hoursSummary().map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label">Say hello</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={telLink()} className="hover:text-amber">{siteConfig.phone}</a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-amber">{siteConfig.email}</a>
              </li>
              <li>
                <a href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-amber">
                  <InstagramIcon className="size-4" /> {siteConfig.links.instagramHandle}
                  <span className="sr-only">on Instagram (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-14">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {[
              ["/menu", "Menu"],
              ["/about", "Our Story"],
              ["/history", "Burger History"],
              ["/order", "Order Online"],
              ["/visit", "Visit Us & FAQ"],
              ["/contact", "Party Orders"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-cream/75 transition-colors duration-500 hover:text-amber">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p>FSSAI Lic. No. {siteConfig.fssai}</p>
        </div>
      </div>
    </footer>
  );
}
