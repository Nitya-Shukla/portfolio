/**
 * Deterministic generative helpers.
 * Seeded on purpose: server and client render the same first frame, so no
 * hydration mismatch and no layout flash before the animation takes over.
 */

/** mulberry32: small, fast, good enough for visual noise. */
export function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fade = (t: number) => t * t * (3 - 2 * t);

/** 1-D value noise. Smooth, cheap, plenty for ribbons and waveforms. */
export function makeNoise1D(seed = 1) {
  const rnd = prng(seed);
  const table = Array.from({ length: 256 }, () => rnd() * 2 - 1);
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const a = table[((i % 256) + 256) % 256];
    const b = table[(((i + 1) % 256) + 256) % 256];
    return a + (b - a) * fade(f);
  };
}

/** 2-D value noise, used for the drifting background field. */
export function makeNoise2D(seed = 1) {
  const rnd = prng(seed);
  const size = 128;
  const table = Array.from({ length: size * size }, () => rnd() * 2 - 1);
  const at = (x: number, y: number) =>
    table[(((y % size) + size) % size) * size + (((x % size) + size) % size)];
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = fade(x - xi);
    const yf = fade(y - yi);
    const top = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * xf;
    const bot = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * xf;
    return top + (bot - top) * yf;
  };
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Maps v from [a,b] to [0,1], clamped. Handy for scroll-driven staging. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

/** Formats seconds as a film timecode: 00:07:12 (mm:ss:frames at 24fps). */
export function timecode(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const f = Math.floor((seconds % 1) * 24);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(m)}:${p(s)}:${p(f)}`;
}
