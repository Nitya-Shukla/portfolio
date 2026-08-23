"use client";

import { useRef } from "react";
import { fitCanvas, useRaf } from "@/hooks/use-raf";
import { makeNoise1D } from "@/lib/gen";
import type { Plate as PlateMode } from "@/lib/content";

const n = makeNoise1D(53);
const CYAN = (a: number) => `oklch(0.82 0.14 200 / ${a})`;
const VIOLET = (a: number) => `oklch(0.72 0.17 300 / ${a})`;
const WHITE = (a: number) => `oklch(0.97 0.01 250 / ${a})`;

/** One abstract plate per chapter, advanced by both time and scroll. */
export function Plate({
  mode,
  progressRef,
}: {
  mode: PlateMode;
  progressRef: React.RefObject<number>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useRaf((t) => {
    const canvas = ref.current;
    if (!canvas) return;
    const fitted = fitCanvas(canvas, 1.7);
    if (!fitted) return;
    const { ctx, w, h } = fitted;
    const p = Math.min(1, Math.max(0, progressRef.current ?? 0));

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    if (mode === "voxel") voxel(ctx, w, h, t, p);
    if (mode === "layers") layers(ctx, w, h, t, p);
    if (mode === "branch") branch(ctx, w, h, t, p);
    if (mode === "fleet") fleet(ctx, w, h, t, p);

    ctx.globalCompositeOperation = "source-over";
  }, ref);

  return <canvas ref={ref} aria-hidden className="size-full" style={{ contain: "strict" }} />;
}

/** A world made of cubes, assembling itself as you read. */
function voxel(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: number) {
  const size = Math.min(w, h) * 0.075;
  const cols = 9;
  const rows = 7;
  const ox = w * 0.5;
  const oy = h * 0.42;

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const k = (i * rows + j) / (cols * rows);
      if (k > 0.15 + p * 0.9) continue;
      const lift = Math.max(0, n(i * 2.1 + j * 3.7 + t * 0.35)) * size * 1.4;
      const x = ox + (i - cols / 2) * size * 1.02 + (j - rows / 2) * size * 1.02;
      const y = oy + (i - cols / 2) * size * 0.52 - (j - rows / 2) * size * 0.52 - lift;

      // top face
      ctx.beginPath();
      ctx.moveTo(x, y - size * 0.5);
      ctx.lineTo(x + size, y);
      ctx.lineTo(x, y + size * 0.5);
      ctx.lineTo(x - size, y);
      ctx.closePath();
      ctx.fillStyle = CYAN(0.045 + lift / size * 0.05);
      ctx.fill();
      ctx.strokeStyle = CYAN(0.1);
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // sides
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x, y + size * 0.5);
      ctx.lineTo(x, y + size * 1.1);
      ctx.lineTo(x - size, y + size * 0.6);
      ctx.closePath();
      ctx.fillStyle = VIOLET(0.05);
      ctx.fill();
    }
  }
}

/** Nested frames: the layers a request falls through. */
function layers(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: number) {
  const rings = 7;
  const cx = w / 2;
  const cy = h / 2;
  const active = Math.floor(p * rings * 1.2) % rings;

  for (let i = 0; i < rings; i++) {
    const k = i / rings;
    const rw = w * (0.14 + k * 0.5);
    const rh = h * (0.1 + k * 0.42);
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.1 - i * 0.7);
    const hot = i === active;
    ctx.strokeStyle = hot ? CYAN(0.22 + pulse * 0.2) : WHITE(0.05 + k * 0.03);
    ctx.lineWidth = hot ? 1.6 : 1;
    ctx.beginPath();
    ctx.rect(cx - rw / 2, cy - rh / 2, rw, rh);
    ctx.stroke();
  }

  // The request itself, falling inward.
  const y = cy - h * 0.34 + ((t * 0.12) % 1) * h * 0.68;
  ctx.fillStyle = VIOLET(0.5);
  ctx.beginPath();
  ctx.arc(cx, y, 2.4, 0, Math.PI * 2);
  ctx.fill();
}

/** A search tree: each question halving what is left. */
function branch(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: number) {
  const depth = 6;
  const draw = (x: number, y: number, dx: number, level: number) => {
    if (level > depth) return;
    const dy = h * 0.11;
    const grow = Math.min(1, Math.max(0, p * (depth + 1) - level + 0.4));
    if (grow <= 0) return;
    for (const dir of [-1, 1] as const) {
      const nx = x + dir * dx;
      const ny = y + dy;
      const live = Math.sin(t * 0.9 + level * 1.3 + dir) > 0.55;
      ctx.strokeStyle = live ? CYAN(0.3) : WHITE(0.06);
      ctx.lineWidth = live ? 1.4 : 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + dy * grow * 0.45);
      ctx.lineTo(nx * grow + x * (1 - grow), ny);
      ctx.stroke();
      if (grow > 0.98) draw(nx, ny, dx * 0.55, level + 1);
    }
    ctx.fillStyle = VIOLET(0.35);
    ctx.beginPath();
    ctx.arc(x, y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  };
  draw(w / 2, h * 0.1, w * 0.22, 0);
}

/** A fleet, descending. */
function fleet(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: number) {
  const cols = 11;
  const rows = 4;
  const sway = Math.sin(t * 0.5) * w * 0.05;
  const drop = ((t * 0.03) % 1) * h * 0.12;

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const hit = n(i * 4.3 + j * 7.1) > 0.55 && p > 0.4;
      if (hit) continue;
      const x = w * 0.18 + (i / (cols - 1)) * w * 0.64 + sway;
      const y = h * 0.16 + j * h * 0.1 + drop;
      const s = Math.min(w, h) * 0.014;
      ctx.fillStyle = j % 2 ? CYAN(0.3) : VIOLET(0.28);
      ctx.fillRect(x - s, y - s * 0.6, s * 2, s * 1.2);
      ctx.fillRect(x - s * 0.5, y - s * 1.2, s, s * 0.6);
    }
  }

  // Return fire.
  const shots = 4;
  for (let i = 0; i < shots; i++) {
    const phase = (t * 0.55 + i * 0.31) % 1;
    const x = w * (0.3 + 0.4 * ((i * 0.37) % 1));
    const y = h * (0.95 - phase * 0.8);
    ctx.fillStyle = WHITE(0.5 * (1 - phase));
    ctx.fillRect(x, y, 1.6, 12);
  }
}
