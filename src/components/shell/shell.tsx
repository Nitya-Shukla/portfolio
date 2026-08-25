"use client";

import { useEffect, useState } from "react";
import { Frame, Terminal } from "@/components/shell/terminal";
import { Readable } from "@/components/readable";

/**
 * Desktop gets the shell. Phones get the readable wall by default, because
 * typing into a fake prompt on a phone keyboard is nobody's idea of fun, with
 * a way in for anyone who wants it anyway.
 */
export function Shell() {
  const [mode, setMode] = useState<"pending" | "terminal" | "readable">("pending");

  useEffect(() => {
    setMode(window.matchMedia("(max-width: 639px)").matches ? "readable" : "terminal");
  }, []);

  if (mode === "pending") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="caret" aria-hidden />
      </div>
    );
  }

  if (mode === "readable") {
    return (
      <>
        <div className="grain" aria-hidden />
        <div className="mx-auto w-full max-w-4xl px-5 pt-5">
          <button
            type="button"
            onClick={() => setMode("terminal")}
            className="rounded-md border border-border/80 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-lime/60 hover:text-lime"
          >
            open the terminal anyway
          </button>
        </div>
        <Readable back={false} />
      </>
    );
  }

  return (
    <>
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
      <div className="flex min-h-screen items-center px-4 py-6 sm:px-6">
        <Frame>
          <Terminal />
        </Frame>
      </div>
    </>
  );
}
