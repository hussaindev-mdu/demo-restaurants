import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

const ROUTES: [path: string, priority: number][] = [
  ["/", 1],
  ["/menu/", 0.9],
  ["/order/", 0.8],
  ["/visit/", 0.8],
  ["/about/", 0.6],
  ["/history/", 0.5],
  ["/contact/", 0.6],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map(([path, priority]) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  }));
}
