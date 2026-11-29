import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - default (`npm run build`): full Next.js server — Vercel or any Node host.
 *    The contact form posts to /api/contact (Resend).
 *  - GitHub Pages (`npm run build:pages`, sets GITHUB_PAGES=true): static export
 *    to /out under NEXT_PUBLIC_BASE_PATH. No server, so /api/contact is left out
 *    and the form falls back to a form service or WhatsApp (see Contact.tsx).
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isPages ? "true" : "false",
  },
  // `route.server.ts` files (server-only handlers) are only picked up in server builds.
  pageExtensions: isPages ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  ...(isPages
    ? {
        output: "export" as const,
        basePath: basePath || undefined,
        trailingSlash: true,
        // GitHub Pages has no image optimizer; images are already sized/compressed WebP/JPEG.
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          qualities: [70, 80, 90],
        },
        async headers() {
          return [
            {
              // Frame sequence never changes between deploys of the same build.
              source: "/frames/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
            {
              // Content-hashed finished-burger stills (new file name whenever the image changes)
              source: "/hero/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ];
        },
      }),
};

export default nextConfig;
