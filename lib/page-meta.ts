import type { Metadata } from "next";
import { siteConfig } from "./site-config";

/** Per-page metadata with an absolute canonical URL (keeps a GitHub Pages sub-path). */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${siteConfig.name}`, description, url },
  };
}
