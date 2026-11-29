"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { ClockIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { directionsUrl, formatTime, fullAddress, mapsEmbedUrl, siteConfig, telLink } from "@/lib/site-config";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function VisitUs() {
  // computed after mount so server and client markup match
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(DAYS[new Date().getDay()]), []);

  return (
    <section id="visit" aria-labelledby="visit-title" className="relative py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="label">Visit us</p>
          <h2 id="visit-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            Find us at <span className="text-amber">{siteConfig.area}.</span>
          </h2>

          <dl className="mt-10 space-y-7">
            <div className="flex gap-4">
              <dt><PinIcon className="mt-0.5 size-5 text-amber" /><span className="sr-only">Address</span></dt>
              <dd>
                <address className="not-italic leading-relaxed text-cream/80">{fullAddress()}</address>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt><PhoneIcon className="mt-0.5 size-5 text-amber" /><span className="sr-only">Phone</span></dt>
              <dd>
                <a href={telLink()} className="text-cream/80 underline-offset-4 hover:text-amber hover:underline">{siteConfig.phone}</a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt><ClockIcon className="mt-0.5 size-5 text-amber" /><span className="sr-only">Opening hours</span></dt>
              <dd className="w-full max-w-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Opening hours</caption>
                  <tbody>
                    {siteConfig.hours.map((h) => {
                      const isToday = h.day === today;
                      return (
                        <tr key={h.day} className={isToday ? "text-amber" : "text-cream/70"} aria-current={isToday ? "date" : undefined}>
                          <th scope="row" className="py-1.5 pr-6 text-left font-medium">
                            {h.day}
                            {isToday && <span className="ml-2 text-[0.65rem] uppercase tracking-[0.18em]">Today</span>}
                          </th>
                          <td className="py-1.5 text-right tabular-nums">
                            {"closed" in h ? "Closed" : `${formatTime(h.open)} – ${formatTime(h.close)}`}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </dd>
            </div>
          </dl>

          <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "lg", "mt-10")}>
            Get directions <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </Reveal>

        <Reveal delay={0.1} className="relative min-h-[22rem] overflow-hidden rounded-2xl bg-surface ring-1 ring-line lg:min-h-full">
          <iframe
            title={`Map showing ${siteConfig.name} at ${siteConfig.area}`}
            src={mapsEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.35)_contrast(1.05)_brightness(0.85)]"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
