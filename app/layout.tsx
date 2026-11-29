import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/ui/Nav";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MotionProvider } from "@/components/ui/MotionProvider";
import manifest from "@/lib/frames-manifest.json";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap", weight: ["500", "600", "700", "800"] });
const body = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const { name, city, area } = siteConfig;
const title = `${name} | Best Burgers in ${city}`;
const description = `${name} is a burger café at ${area}, ${city}: stacked, hand-pressed burgers, loaded fries and thick shakes. Looking for the best burgers in ${city}? Dine in, order online or message us on WhatsApp.`;

// Absolute URLs (not relative to metadataBase) so a GitHub Pages sub-path like /repo is kept.
const ogImage = `${siteConfig.url}/finished.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${name}` },
  description,
  keywords: [
    `best burgers in ${city}`,
    `burger restaurant ${city}`,
    `${area} burgers`,
    `burgers near ${area}`,
    `${name} café`,
    "smash burgers",
    "burger delivery",
  ],
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/`,
    siteName: name,
    title,
    description: `Stacked, hand-pressed burgers at ${area}. The burger restaurant ${city} keeps coming back to.`,
    locale: "en_IN",
    images: [{ url: ogImage, width: manifest.desktop.width, height: manifest.desktop.height, alt: `${name} signature burger` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: `Stacked, hand-pressed burgers at ${area}, ${city}.`,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: manifest.background,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
      // page background = colour sampled from the first hero frame
      style={{ "--bg": manifest.background } as CSSProperties}
    >
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber focus:px-5 focus:py-3 focus:font-semibold focus:text-bg">
          Skip to content
        </a>
        <MotionProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
