/**
 * Deployment helpers.
 *
 * On GitHub Pages the site lives under a sub-path (https://<user>.github.io/<repo>/).
 * next/link adds that prefix automatically, but plain asset URLs — next/image `src`,
 * fetch() calls for the hero frames, <link rel="preload"> — need it added by hand.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** true for the static GitHub Pages build (no server, so no /api routes). */
export const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

/** Prefix a root-relative public asset path ("/food/x.jpg") with the base path. */
export const asset = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? `${BASE_PATH}${path}` : path);
