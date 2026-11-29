import { getImageProps } from "next/image";
import { FRAME_ASPECT, firstFrameUrl, finishedUrl } from "./frames";
import manifest from "@/lib/frames-manifest.json";

/**
 * Static image positioned with exactly the same geometry as the canvas
 * (see frameRect in lib/frame-sequence.ts), using container-query units of the
 * sticky stage. Shows instantly (and without JS) until the canvas has drawn.
 *
 * Width = min(max(100cqw, 100cqh·aspect), 150cqw) mirrors
 * scale = min(cover, burgerFit).
 */
export function HeroPoster({ variant = "first", alt = "" }: { variant?: "first" | "finished"; alt?: string }) {
  const desktopSrc = variant === "first" ? firstFrameUrl(false) : finishedUrl(false);
  const mobileSrc = variant === "first" ? firstFrameUrl(true) : finishedUrl(true);
  const common = { alt, unoptimized: true, fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: mobileSet },
  } = getImageProps({ ...common, src: mobileSrc, width: manifest.mobile.width, height: manifest.mobile.height });
  const { props } = getImageProps({ ...common, src: desktopSrc, width: manifest.desktop.width, height: manifest.desktop.height });

  return (
    <>
      {/* React hoists these to <head>: the poster is the LCP element, so fetch it first */}
      <link rel="preload" as="image" href={mobileSrc} media="(max-width: 767.98px)" fetchPriority="high" />
      <link rel="preload" as="image" href={desktopSrc} media="(min-width: 768px)" fetchPriority="high" />
      <picture>
      <source media="(max-width: 767.98px)" srcSet={mobileSet ?? mobileSrc} />
      <img
        {...props}
        className="hero-poster absolute left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
        style={{ ["--ar" as string]: FRAME_ASPECT, aspectRatio: String(FRAME_ASPECT) }}
        draggable={false}
      />
      </picture>
    </>
  );
}
