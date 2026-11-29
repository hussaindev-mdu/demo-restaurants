import manifest from "@/lib/frames-manifest.json";
import type { FrameSetInfo } from "@/lib/frame-sequence";
import { asset } from "@/lib/base-path";

/** Everything the hero needs to know about the frames comes from the generated manifest. */
export const FRAME_COUNT = manifest.count;
export const FRAME_BG = manifest.background;

export const frameSet = (mobile: boolean): FrameSetInfo => {
  const s = mobile ? manifest.mobile : manifest.desktop;
  return { path: asset(s.path), width: s.width, height: s.height, count: manifest.count, pad: manifest.pad };
};

export const firstFrameUrl = (mobile: boolean) => {
  const s = frameSet(mobile);
  return `${s.path}/frame-${"1".padStart(s.pad, "0")}.webp`;
};

export const finishedUrl = (mobile: boolean) => asset(mobile ? manifest.finished.mobile : manifest.finished.desktop);

export const FRAME_ASPECT = manifest.desktop.width / manifest.desktop.height;

/** Vertical anchor of the burger within the area below the nav: centred on desktop, raised on mobile so text fits below. */
export const ANCHOR_Y = { desktop: 0.5, mobile: 0.32 } as const;

/** Height of the fixed nav bar in CSS px (h-16). The frame is always drawn below it. */
export const NAV_HEIGHT = 64;

/** Scroll ranges (0–1 of the pinned hero) for each overlay. */
export const STAGES = {
  intro: [0, 0.3],
  build: [0.3, 0.75],
  finish: [0.75, 1],
} as const;

/** The last 8% of the scroll crossfades into finished.webp. */
export const FINISH_CROSSFADE_START = 0.92;
