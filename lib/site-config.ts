/**
 * Business details — the single place to edit name, contact info, hours and links.
 *
 * Everything marked PLACEHOLDER must be replaced with the café's real details
 * before launch.
 */

export type DayHours = { day: string; open: string; close: string } | { day: string; closed: true };

export const siteConfig = {
  name: "Delight",
  /** Shown under the headline in the hero. PLACEHOLDER (from the brief's example). */
  tagline: "Built layer by layer.",
  type: "Café",
  /** Area / landmark the café is in. */
  area: "Dubal Mall",
  /** PLACEHOLDER — city name, used in the hero label, page title and SEO. */
  city: "[City]",
  /** PLACEHOLDER — year the café opened. */
  since: "[Year]",

  /** Public URL with no trailing slash. On GitHub Pages this includes the repo path. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/+$/, ""),

  /** PLACEHOLDER — display format. */
  phone: "+91 98765 43210",
  /** PLACEHOLDER — digits only, country code first, no "+" (used in wa.me links). */
  whatsappNumber: "919876543210",
  /** PLACEHOLDER — public email shown on the site (enquiries go to CONTACT_TO_EMAIL). */
  email: "hello@example.com",

  address: {
    /** PLACEHOLDER */
    street: "[Shop No.], Dubal Mall",
    locality: "[City]",
    region: "[State]",
    postalCode: "[PIN]",
    country: "IN",
  },
  /** PLACEHOLDER — set to { lat, lng } for an exact map pin. When null, the map searches `mapQuery`. */
  coordinates: null as { lat: number; lng: number } | null,
  mapQuery: "Dubal Mall",

  /** PLACEHOLDER hours. 24h "HH:MM"; a close time of "00:00" means midnight. */
  hours: [
    { day: "Monday", open: "11:00", close: "23:00" },
    { day: "Tuesday", open: "11:00", close: "23:00" },
    { day: "Wednesday", open: "11:00", close: "23:00" },
    { day: "Thursday", open: "11:00", close: "23:00" },
    { day: "Friday", open: "11:00", close: "00:00" },
    { day: "Saturday", open: "11:00", close: "00:00" },
    { day: "Sunday", open: "11:00", close: "23:00" },
  ] satisfies DayHours[] as DayHours[],

  links: {
    /** PLACEHOLDER — the café's Swiggy listing URL */
    swiggy: "https://www.swiggy.com/",
    /** PLACEHOLDER — the café's Zomato listing URL */
    zomato: "https://www.zomato.com/",
    /** PLACEHOLDER */
    instagram: "https://www.instagram.com/",
    instagramHandle: "@delight",
  },

  /** PLACEHOLDER — delivery-area note shown in the Order section. */
  deliveryNote:
    "We deliver within roughly 5 km of Dubal Mall. Delivery areas, timings and charges are set by each app — check yours at checkout.",

  /** PLACEHOLDER — 14-digit FSSAI licence number. */
  fssai: "00000000000000",

  /** Menu item (by id in /data/menu.ts) featured at the end of the hero. */
  signatureItemId: "delight-stack",

  priceRange: "₹₹",
  servesCuisine: ["Burgers", "American", "Café", "Fast Food"],
};

export const whatsappLink = (text = `Hi ${siteConfig.name}, I'd like to place an order`) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text).replace(/'/g, "%27")}`;

export const telLink = () => `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

export const fullAddress = () => {
  const a = siteConfig.address;
  return [a.street, a.locality, a.region, a.postalCode].filter(Boolean).join(", ");
};

export const mapsEmbedUrl = () => {
  const q = siteConfig.coordinates
    ? `${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}`
    : `${siteConfig.mapQuery} ${siteConfig.address.locality}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
};

export const directionsUrl = () => {
  const dest = siteConfig.coordinates
    ? `${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}`
    : `${siteConfig.name} ${siteConfig.mapQuery} ${siteConfig.address.locality}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
};

/** "23:00" → "11 PM", "00:00" → "Midnight". */
export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  if (h % 24 === 0 && !m) return "Midnight";
  if (h === 12 && !m) return "Noon";
  const suffix = h >= 12 && h < 24 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${suffix}`;
};
