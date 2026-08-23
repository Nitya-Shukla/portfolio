"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, useRaf } from "@/hooks/use-raf";
import { makeNoise2D, prng } from "@/lib/gen";

const cloud = makeNoise2D(19);

type Star = { x: number; y: number; z: number; s: number };

/**
 * The set: three parallax layers of stars over a slow nebula, with a meteor
 * every so often. Seeded, so the first frame is identical on server and
 * client, and drawn in code rather than shipped as an image.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  const stars = useRef<Star[]>([]);
  const pointer = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  useEffect(() => {
    const rnd = prng(7);
    stars.current = Array.from({ length: 260 }, () => ({
      x: rnd(),
      y: rnd(),
      z: 0.3 + rnd() * 0.7,
      s: rnd(),
    }));
    const onMove = (e: PointerEvent) => {
      pointer.current.tx = e.clientX / window.innerWidth;
      pointer.current.ty = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useRaf((t) => {
    const canvas = ref.current;
    if (!canvas) return;
    const fitted = fitCanvas(canvas, 1.6);
    if (!fitted) return;
    const { ctx, w, h } = fitted;

    const p = pointer.current;
    p.x += (p.tx - p.x) * 0.03;
    p.y += (p.ty - p.y) * 0.03;

    ctx.clearRect(0, 0, w, h);

    // Nebula: two noise-driven washes, moving at different rates.
    const cells = 26;
    const cw = w / cells;
    const ch = h / cells;
    for (let i = 0; i < cells; i++) {
      for (let j = 0; j < cells; j++) {
        const n = cloud(i * 0.28 + t * 0.012, j * 0.28 - t * 0.008);
        const m = cloud(i * 0.11 - t * 0.006, j * 0.11 + t * 0.01);
        const a = Math.max(0, n * 0.5 + m * 0.5);
        if (a < 0.12) continue;
        const violet = m > n;
        ctx.fillStyle = violet
          ? `oklch(0.7 0.17 300 / ${a * 0.05})`
          : `oklch(0.82 0.14 200 / ${a * 0.045})`;
        ctx.fillRect(i * cw, j * ch, cw + 1, ch + 1);
      }
    }

    // Stars, parallaxed by depth.
    ctx.globalCompositeOperation = "lighter";
    for (const star of stars.current) {
      const drift = ((star.y + t * 0.004 * star.z) % 1.1) - 0.05;
      const x = (star.x * w + (p.x - 0.5) * 40 * star.z + w) % w;
      const y = drift * h;
      const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(t * (0.6 + star.s) + star.s * 9));
      const r = 0.4 + star.z * 1.1;
      ctx.fillStyle = `oklch(0.97 0.02 ${star.s > 0.8 ? 300 : 220} / ${0.16 + twinkle * 0.5 * star.z})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // A meteor, roughly every twelve seconds.
    const cycle = 12;
    const phase = (t % cycle) / cycle;
    if (phase < 0.09) {
      const k = phase / 0.09;
      const sx = w * 0.16 + w * 0.9 * k;
      const sy = h * -0.08 + h * 0.75 * k;
      const len = 120 + 90 * Math.sin(Math.PI * k);
      const grd = ctx.createLinearGradient(sx, sy, sx - len * 0.7, sy - len * 0.5);
      grd.addColorStop(0, `oklch(0.98 0.03 220 / ${0.5 * Math.sin(Math.PI * k)})`);
      grd.addColorStop(1, "oklch(0.98 0.03 220 / 0)");
      ctx.strokeStyle = grd;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - len * 0.7, sy - len * 0.5);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";
  }, ref);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 size-full"
      style={{ contain: "strict" }}
    />
  );
}
