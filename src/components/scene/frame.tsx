"use client";

import { useEffect, useRef, useState } from "react";
import { her } from "@/lib/content";
import { timecode } from "@/lib/gen";

const jumps = [
  { href: "#builds", label: "Builds" },
  { href: "#work", label: "Work" },
  { href: "#kit", label: "Kit" },
  { href: "#contact", label: "Contact" },
];

/** Fixed frame furniture: name, running timecode, jumps, resume. */
export function Frame() {
  const [t, setT] = useState(0);
  const start = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(9);
      return;
    }
    let raf = 0;
    const loop = (now: number) => {
      start.current ??= now;
      setT((now - start.current) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-film/70 backdrop-blur-md">
      <div className="mx-auto flex h-12 w-full max-w-5xl items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="font-mono text-[13px] tracking-tight hover:text-primary">
          <span className="text-primary">ns</span>
          <span className="text-muted-foreground">/</span>
          {her.handle.toLowerCase()}
        </a>
        <span className="ml-auto hidden font-mono text-[11px] tabular-nums text-muted-foreground sm:inline">
          {timecode(t)}
        </span>
        <nav className="flex items-center gap-1">
          <span className="hidden items-center gap-1 sm:flex">
            {jumps.map((j) => (
              <a
                key={j.href}
                href={j.href}
                className="rounded px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-panel hover:text-foreground"
              >
                {j.label}
              </a>
            ))}
          </span>
          <a
            href={her.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-border px-2.5 py-1 font-mono text-[11px] transition-colors hover:border-primary hover:text-primary"
          >
            CV
          </a>
        </nav>
      </div>
      <div className="rule" />
    </header>
  );
}
