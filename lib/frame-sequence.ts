/**
 * FrameSequence — progressive loader + decoded-bitmap window for the hero scrub.
 *
 * - Frame 1 is fetched and decoded first (fast first paint).
 * - The rest are fetched as compressed blobs, nearest-to-the-current-frame first,
 *   so whatever the user scrolls to next is always what arrives next.
 * - Decoding (createImageBitmap, off the main thread) is limited to a window
 *   around the current frame. Decoded frames outside the window are closed.
 *   240 decoded 1280×720 frames would be ~900 MB; the window keeps it bounded.
 * - `nearest(i)` never waits: it returns the closest decoded frame, so drawing
 *   never blocks on the network or the decoder.
 */

export type FrameSetInfo = {
  path: string;
  count: number;
  pad: number;
  width: number;
  height: number;
};

type Options = {
  /** Decoded frames kept on each side of the current frame. */
  window: number;
  /** Parallel network requests. */
  fetchConcurrency?: number;
  onFrameReady?: (index: number) => void;
};

export class FrameSequence {
  readonly info: FrameSetInfo;
  private opts: Required<Omit<Options, "onFrameReady">> & Pick<Options, "onFrameReady">;
  private blobs: (Blob | null)[];
  private bitmaps = new Map<number, ImageBitmap>();
  private fetching = new Set<number>();
  private decoding = new Set<number>();
  private failed = new Set<number>();
  private center = 0;
  private activeFetches = 0;
  private abort = new AbortController();
  private destroyed = false;

  constructor(info: FrameSetInfo, opts: Options) {
    this.info = info;
    this.opts = { fetchConcurrency: 6, ...opts };
    this.blobs = new Array(info.count).fill(null);
  }

  url(index: number) {
    return `${this.info.path}/frame-${String(index + 1).padStart(this.info.pad, "0")}.webp`;
  }

  /** Load frame 1 immediately, then everything else progressively. */
  async start() {
    await this.fetchFrame(0);
    await this.decode(0);
    this.pump();
  }

  /** Tell the loader where the user is; reprioritises fetch + decode. */
  setCenter(index: number) {
    const i = Math.max(0, Math.min(this.info.count - 1, Math.round(index)));
    if (i === this.center) return;
    this.center = i;
    this.evict();
    this.scheduleDecodes();
    this.pump();
  }

  /** Closest decoded frame to `index` (exact if available). */
  nearest(index: number): { bitmap: ImageBitmap; index: number } | null {
    const i = Math.round(index);
    const exact = this.bitmaps.get(i);
    if (exact) return { bitmap: exact, index: i };
    for (let d = 1; d < this.info.count; d++) {
      const a = this.bitmaps.get(i - d);
      if (a) return { bitmap: a, index: i - d };
      const b = this.bitmaps.get(i + d);
      if (b) return { bitmap: b, index: i + d };
    }
    return null;
  }

  get(index: number) {
    return this.bitmaps.get(index) ?? null;
  }

  destroy() {
    this.destroyed = true;
    this.abort.abort();
    for (const bm of this.bitmaps.values()) bm.close();
    this.bitmaps.clear();
    this.blobs = [];
  }

  // ---------------------------------------------------------------------------

  private inWindow(i: number) {
    return Math.abs(i - this.center) <= this.opts.window;
  }

  private evict() {
    for (const [i, bm] of this.bitmaps) {
      // keep frame 0 as a permanent fallback
      if (i !== 0 && !this.inWindow(i)) {
        bm.close();
        this.bitmaps.delete(i);
      }
    }
  }

  private scheduleDecodes() {
    const { count } = this.info;
    for (let d = 0; d <= this.opts.window; d++) {
      for (const i of d === 0 ? [this.center] : [this.center + d, this.center - d]) {
        if (i < 0 || i >= count) continue;
        if (this.blobs[i] && !this.bitmaps.has(i) && !this.decoding.has(i)) void this.decode(i);
      }
    }
  }

  /** Next frame to fetch: the unfetched frame closest to the current position. */
  private nextToFetch(): number {
    const { count } = this.info;
    for (let d = 0; d < count; d++) {
      for (const i of d === 0 ? [this.center] : [this.center + d, this.center - d]) {
        if (i < 0 || i >= count) continue;
        if (!this.blobs[i] && !this.fetching.has(i) && !this.failed.has(i)) return i;
      }
    }
    return -1;
  }

  private pump() {
    while (!this.destroyed && this.activeFetches < this.opts.fetchConcurrency) {
      const i = this.nextToFetch();
      if (i < 0) return;
      this.activeFetches++;
      void this.fetchFrame(i).finally(() => {
        this.activeFetches--;
        if (!this.destroyed) {
          if (this.inWindow(i) && this.blobs[i]) void this.decode(i);
          this.pump();
        }
      });
    }
  }

  private async fetchFrame(i: number) {
    if (this.blobs[i] || this.fetching.has(i)) return;
    this.fetching.add(i);
    try {
      const res = await fetch(this.url(i), { signal: this.abort.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.blobs[i] = await res.blob();
    } catch (err) {
      if (!this.destroyed) {
        this.failed.add(i);
        console.warn(`[hero] frame ${i + 1} failed to load`, err);
      }
    } finally {
      this.fetching.delete(i);
    }
  }

  private async decode(i: number) {
    const blob = this.blobs[i];
    if (!blob || this.decoding.has(i) || this.bitmaps.has(i)) return;
    this.decoding.add(i);
    try {
      const bm = await createImageBitmap(blob);
      if (this.destroyed || (i !== 0 && !this.inWindow(i))) {
        bm.close();
        return;
      }
      this.bitmaps.set(i, bm);
      this.opts.onFrameReady?.(i);
    } catch (err) {
      console.warn(`[hero] frame ${i + 1} failed to decode`, err);
    } finally {
      this.decoding.delete(i);
    }
  }
}

/** Load a single image as an ImageBitmap (used for finished.webp). */
export async function loadBitmap(url: string, signal?: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return createImageBitmap(await res.blob());
}

/**
 * Where the frame is drawn inside a canvas of size cw×ch.
 *
 * Behaves like `object-fit: cover`, except on tall/narrow screens: there the
 * scale is capped so the finished burger (≈60% of the frame width) still fits
 * across the screen. The uncovered strips above/below are the same colour as
 * the frame background, so the image has no visible edges.
 *
 * It is also never taller than the space below the fixed nav (`topInset`), so
 * on wide screens the top bun is never cropped or hidden behind the nav; the
 * side strips then show the background colour instead (feathered by the caller).
 *
 * `anchorY` is the vertical centre as a fraction of the area below the nav
 * (0.5 = middle; mobile uses ~0.32 so the overlay text fits below the burger).
 */
export function frameRect(cw: number, ch: number, iw: number, ih: number, anchorY = 0.5, topInset = 0) {
  const avail = Math.max(1, ch - topInset);
  const cover = Math.max(cw / iw, ch / ih);
  const burgerFit = (1.5 * cw) / iw;
  const heightFit = avail / ih;
  const scale = Math.min(cover, burgerFit, heightFit);
  const w = iw * scale;
  const h = ih * scale;
  const x = (cw - w) / 2;
  let y = topInset + avail * anchorY - h / 2;
  y = Math.min(Math.max(y, topInset), ch - h);
  return { x, y, w, h };
}
