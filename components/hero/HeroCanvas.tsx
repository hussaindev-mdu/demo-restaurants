"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { FrameSequence, frameRect, loadBitmap } from "@/lib/frame-sequence";
import { ANCHOR_Y, FINISH_CROSSFADE_START, FRAME_BG, FRAME_COUNT, NAV_HEIGHT, finishedUrl, frameSet } from "./frames";

const MAX_DPR = 2;
/** Smoothing per animation frame. High enough to feel 1:1 with the scrollbar, low enough to hide wheel steps. */
const FOLLOW = 0.3;

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
}

/**
 * Draws the burger sequence on a <canvas>, driven by `progress` (0 → 1).
 * Fractional frame positions are blended (frame N + frame N+1 at alpha t),
 * so scrubbing is continuous with no snapping in either direction.
 */
export function HeroCanvas({ progress, mobile }: { progress: MotionValue<number>; mobile: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const set = frameSet(mobile);
    const anchorY = mobile ? ANCHOR_Y.mobile : ANCHOR_Y.desktop;
    const [br, bg, bb] = hexToRgb(FRAME_BG);
    const solid = `rgb(${br} ${bg} ${bb})`;
    const clear = `rgb(${br} ${bg} ${bb} / 0)`;

    let needsDraw = true;
    let visible = true;
    let hasDrawn = false;
    let current = progress.get();
    let finished: ImageBitmap | null = null;
    let raf = 0;
    let dpr = 1;
    const abort = new AbortController();

    const seq = new FrameSequence(set, {
      window: mobile ? 18 : 30,
      onFrameReady: () => {
        needsDraw = true;
      },
    });
    seq.setCenter(current * (FRAME_COUNT - 1));
    seq.start().catch(() => {});
    loadBitmap(finishedUrl(mobile), abort.signal)
      .then((bm) => {
        if (abort.signal.aborted) bm.close();
        else {
          finished = bm;
          needsDraw = true;
        }
      })
      .catch(() => {});

    // --- sizing (devicePixelRatio aware) -----------------------------------
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        needsDraw = true;
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) needsDraw = true;
    });
    io.observe(canvas);

    // --- drawing -------------------------------------------------------------
    const draw = (p: number) => {
      const W = canvas.width;
      const H = canvas.height;
      const f = p * (FRAME_COUNT - 1);
      seq.setCenter(f);

      const i0 = Math.floor(f);
      const t = f - i0;
      const a = seq.get(i0);
      const b = t > 0.001 ? seq.get(Math.min(i0 + 1, FRAME_COUNT - 1)) : null;
      const base = a ? a : seq.nearest(f)?.bitmap;
      if (!base) return false;

      const r = frameRect(W, H, set.width, set.height, anchorY, NAV_HEIGHT * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.globalAlpha = 1;
      ctx.fillStyle = solid;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(base, r.x, r.y, r.w, r.h);
      if (a && b) {
        ctx.globalAlpha = t;
        ctx.drawImage(b, r.x, r.y, r.w, r.h);
      }

      // Final-frame safety net: crossfade into the clean finished still.
      const fin = Math.min(1, Math.max(0, (p - FINISH_CROSSFADE_START) / (1 - FINISH_CROSSFADE_START)));
      if (finished && fin > 0) {
        ctx.globalAlpha = fin;
        ctx.drawImage(finished, r.x, r.y, r.w, r.h);
      }
      ctx.globalAlpha = 1;

      // Feather any image edge that sits inside the canvas into the background colour.
      // Desktop: kept narrow so the bun (which starts ~3% from the frame's top) is never dimmed.
      // Mobile: the frame floats in the middle of the screen, so a softer fade hides its edges.
      const fy = r.h * (mobile ? 0.12 : 0.035);
      const fx = r.w * 0.05;
      const band = (x0: number, y0: number, x1: number, y1: number, rx: number, ry: number, rw: number, rh: number) => {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, solid);
        g.addColorStop(1, clear);
        ctx.fillStyle = g;
        ctx.fillRect(rx, ry, rw, rh);
      };
      if (r.y > 0) band(0, r.y, 0, r.y + fy, 0, r.y - 1, W, fy + 1);
      const bottom = r.y + r.h;
      if (bottom < H) band(0, bottom, 0, bottom - fy, 0, bottom - fy, W, fy + 1);
      if (r.x > 0) {
        band(r.x, 0, r.x + fx, 0, r.x - 1, 0, fx + 1, H);
        band(r.x + r.w, 0, r.x + r.w - fx, 0, r.x + r.w - fx, 0, fx + 1, H);
      }
      return true;
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const target = progress.get();
      const diff = target - current;
      if (diff !== 0) {
        current = Math.abs(diff) < 0.0004 ? target : current + diff * FOLLOW;
        needsDraw = true;
      }
      if (!needsDraw) return;
      needsDraw = false;
      if (draw(current) && !hasDrawn) {
        hasDrawn = true;
        canvas.style.opacity = "1";
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      abort.abort();
      seq.destroy();
      finished?.close();
    };
  }, [mobile, progress]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"
    />
  );
}
