"use client";

import { useEffect, useState } from "react";
import type { Plate } from "@/lib/content";

/**
 * Small CSS-only project marks. No canvas, no images: a few dozen elements
 * that animate on their own.
 */
export function Visual({ kind }: { kind: Plate }) {
  if (kind === "voxel") return <Voxel />;
  if (kind === "layers") return <Layers />;
  if (kind === "branch") return <Branch />;
  return <Fleet />;
}

/** A little world of blocks, lighting up one at a time. */
function Voxel() {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setLit((n) => (n + 1) % 25), 420);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="grid w-fit grid-cols-5 gap-1">
      {Array.from({ length: 25 }, (_, i) => (
        <span
          key={i}
          className="size-2.5 rounded-[2px] transition-colors duration-500"
          style={{
            background:
              i === lit
                ? "var(--primary)"
                : i % 7 === lit % 7
                  ? "color-mix(in oklab, var(--primary) 35%, transparent)"
                  : "color-mix(in oklab, var(--foreground) 9%, transparent)",
          }}
        />
      ))}
    </div>
  );
}

/** A request falling through the layers a framework hides. */
function Layers() {
  return (
    <div className="flex flex-col gap-1.5">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="h-1 rounded-full bg-primary/70"
          style={{
            width: `${68 - i * 13}px`,
            animation: `pulseSoft ${2.4 + i * 0.4}s ease-in-out infinite`,
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Each question halving what is left. */
function Branch() {
  return (
    <svg viewBox="0 0 96 44" className="h-12 w-24" aria-hidden>
      {[
        "M48 6 V16 M48 16 H26 M48 16 H70 M26 16 V24 M70 16 V24",
        "M26 24 H14 M26 24 H38 M14 24 V34 M38 24 V34",
        "M70 24 H58 M70 24 H82 M58 24 V34 M82 24 V34",
      ].map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.2"
          strokeOpacity={0.9 - i * 0.15}
          strokeLinecap="round"
          style={{ animation: `pulseSoft ${3 + i}s ease-in-out infinite` }}
        />
      ))}
      <circle cx="48" cy="6" r="2.2" fill="var(--primary)" />
    </svg>
  );
}

/** A fleet, and something shooting back. */
function Fleet() {
  return (
    <div className="flex w-fit flex-col gap-1.5">
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex gap-1.5">
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              className="size-2 rounded-[2px]"
              style={{
                background:
                  (i + row) % 4 === 0
                    ? "var(--primary)"
                    : "color-mix(in oklab, var(--foreground) 14%, transparent)",
                animation: `pulseSoft ${2 + ((i + row) % 3)}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      ))}
      <span className="mt-1 h-3 w-0.5 self-center bg-primary" />
    </div>
  );
}
