import { siteConfig, fullAddress } from "@/lib/site-config";

const DAY_URL = (d: string) => `https://schema.org/${d}`;

/** Restaurant structured data, generated from lib/site-config.ts. */
export function RestaurantJsonLd() {
  const c = siteConfig;
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${c.url}/#restaurant`,
    name: c.name,
    description: `${c.name} — ${c.tagline} Burgers, shakes and more at ${c.area}, ${c.city}.`,
    url: c.url,
    image: `${c.url}/finished.webp`,
    telephone: c.phone,
    email: c.email,
    servesCuisine: c.servesCuisine,
    priceRange: c.priceRange,
    menu: `${c.url}/#menu`,
    hasMenu: `${c.url}/#menu`,
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address.street,
      addressLocality: c.address.locality,
      addressRegion: c.address.region,
      postalCode: c.address.postalCode,
      addressCountry: c.address.country,
    },
    ...(c.coordinates && {
      geo: { "@type": "GeoCoordinates", latitude: c.coordinates.lat, longitude: c.coordinates.lng },
    }),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`,
    openingHoursSpecification: c.hours
      .filter((h): h is Extract<typeof h, { open: string }> => !("closed" in h))
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_URL(h.day),
        opens: h.open,
        closes: h.close,
      })),
    sameAs: [c.links.instagram],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
