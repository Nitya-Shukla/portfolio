"use client";

import { useEffect, useState } from "react";
import { Tile } from "@/components/bento/tile";

const script = [
  { p: "$", t: "whoami" },
  { p: ">", t: "backend engineer, cs 2026" },
  { p: "$", t: "cat stack.txt" },
  { p: ">", t: "python · fastapi · postgres" },
  { p: ">", t: "typescript · mcp · docker" },
  { p: "$", t: "status" },
  { p: ">", t: "open to work" },
] as const;

/** A shell session that types itself, then holds. */
export function TerminalTile({ delay = 0 }: { delay?: number }) {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLine(script.length);
      return;
    }
    if (line >= script.length) return;
    const target = script[line].t.length;
    if (chars < target) {
      const id = setTimeout(() => setChars((c) => c + 1), 26);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, 420);
    return () => clearTimeout(id);
  }, [line, chars]);

  return (
    <Tile delay={delay} className="justify-between lg:row-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-primary/80" />
        <span className="size-2 rounded-full bg-muted-foreground/40" />
        <span className="size-2 rounded-full bg-muted-foreground/25" />
        <span className="label ml-2">shell</span>
      </div>
      <pre className="flex-1 whitespace-pre-wrap font-mono text-[11.5px] leading-[1.65]">
        {script.slice(0, line).map((l, i) => (
          <span key={i} className="block">
            <span className={l.p === "$" ? "text-primary" : "text-muted-foreground"}>{l.p} </span>
            <span className={l.p === "$" ? "" : "text-muted-foreground"}>{l.t}</span>
          </span>
        ))}
        {line < script.length ? (
          <span className="block">
            <span className={script[line].p === "$" ? "text-primary" : "text-muted-foreground"}>
              {script[line].p}{" "}
            </span>
            <span className={script[line].p === "$" ? "" : "text-muted-foreground"}>
              {script[line].t.slice(0, chars)}
            </span>
            <span className="caret">&nbsp;</span>
          </span>
        ) : null}
      </pre>
    </Tile>
  );
}
