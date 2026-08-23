"use client";

import { useEffect, useRef } from "react";

/**
 * A single rAF loop that pauses when the element is off-screen, the tab is
 * hidden, or the visitor asked for reduced motion. Every canvas on the page
 * goes through this so an idle tab costs nothing.
 */
export function useRaf(
  onFrame: (t: number, dt: number) => void,
  ref?: React.RefObject<HTMLElement | null>,
) {
  const cb = useRef(onFrame);
  cb.current = onFrame;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let onScreen = true;

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (visible && onScreen) cb.current(now / 1000, dt / 1000);
      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      // Paint one static frame, then stop.
      cb.current(0, 0);
      return;
    }

    const onVis = () => {
      visible = !document.hidden;
      last = performance.now();
    };
    document.addEventListener("visibilitychange", onVis);

    let io: IntersectionObserver | undefined;
    const el = ref?.current;
    if (el) {
      io = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          last = performance.now();
        },
        { rootMargin: "120px" },
      );
      io.observe(el);
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
  }, [ref]);
}

/** Sizes a canvas to its box with a capped DPR. Returns the 2D context. */
export function fitCanvas(canvas: HTMLCanvasElement, maxDpr = 2) {
  const dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
  const { width, height } = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.floor(width * dpr));
  const h = Math.max(1, Math.floor(height * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: width, h: height };
}
