"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { commands, complete, findCommand, type Line } from "@/lib/shell";
import { Logo } from "@/components/shell/logo";
import { her } from "@/lib/content";

type Block = { id: number; input?: string; lines: Line[] };

const PROMPT = "nitya@shukla ~ %";

/** The session that plays itself before anyone touches the keyboard. */
const OPENING = ["neofetch", "ls"];

const CHIPS = ["whoami", "ls", "stack", "work", "also", "contact", "resume", "help"];

let nextId = 1;

export function Terminal() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const [typing, setTyping] = useState<string | null>(null);
  const [booted, setBooted] = useState(false);
  const [hint, setHint] = useState<string[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const run = useCallback((raw: string) => {
    const line = raw.trim();
    if (!line) {
      setBlocks((b) => [...b, { id: nextId++, input: "", lines: [] }]);
      return;
    }
    const { command, name, args } = findCommand(line);
    if (name === "clear") {
      setBlocks([]);
      return;
    }
    const lines: Line[] = command
      ? command.run(args)
      : [
          { kind: "text", text: `command not found: ${name}`, tone: "warn" },
          { kind: "text", text: "type 'help' to see what works", tone: "dim" },
        ];
    setBlocks((b) => [...b, { id: nextId++, input: line, lines }]);
    command?.effect?.(args);
  }, []);

  // Type the opening session out, then hand over the keyboard.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      for (const c of OPENING) run(c);
      setBooted(true);
      return;
    }
    let cancelled = false;
    const play = async () => {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      await wait(260);
      for (const cmd of OPENING) {
        for (let i = 1; i <= cmd.length; i++) {
          if (cancelled) return;
          setTyping(cmd.slice(0, i));
          await wait(38);
        }
        await wait(190);
        if (cancelled) return;
        setTyping(null);
        run(cmd);
        await wait(430);
      }
      if (!cancelled) setBooted(true);
    };
    play();
    return () => {
      cancelled = true;
    };
  }, [run]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [blocks, typing, booted]);

  useEffect(() => {
    if (booted) inputRef.current?.focus();
  }, [booted]);

  const submit = (value: string) => {
    setHistory((h) => [value, ...h]);
    setHistIndex(-1);
    setHint([]);
    setInput("");
    run(value);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit(input);
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const { value, options } = complete(input);
      setInput(value);
      setHint(options);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(histIndex + 1, history.length - 1);
      if (i >= 0) {
        setHistIndex(i);
        setInput(history[i]);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = histIndex - 1;
      setHistIndex(i);
      setInput(i >= 0 ? history[i] : "");
      return;
    }
    if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setBlocks([]);
      return;
    }
    if (e.key === "c" && e.ctrlKey) {
      e.preventDefault();
      setBlocks((b) => [...b, { id: nextId++, input: `${input}^C`, lines: [] }]);
      setInput("");
    }
  };

  return (
    <div
      className="flex h-full min-h-0 flex-col"
      onClick={() => {
        if (booted && !window.getSelection()?.toString()) inputRef.current?.focus();
      }}
    >
      <div className="thin-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-6 sm:text-[13.5px]">
        {blocks.map((b) => (
          <div key={b.id} className="mb-3 last:mb-0">
            {b.input !== undefined ? (
              <p className="flex gap-2">
                <span className="shrink-0 text-lime">{PROMPT}</span>
                <span>{b.input}</span>
              </p>
            ) : null}
            {b.lines.length ? <Output lines={b.lines} /> : null}
          </div>
        ))}

        {typing !== null ? (
          <p className="mb-3 flex gap-2">
            <span className="shrink-0 text-lime">{PROMPT}</span>
            <span>
              {typing}
              <span className="caret ml-0.5" />
            </span>
          </p>
        ) : null}

        {booted ? (
          <>
            <div className="flex gap-2">
              <label htmlFor="cmd" className="shrink-0 text-lime">
                {PROMPT}
              </label>
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  id="cmd"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Terminal input"
                  className="w-full bg-transparent caret-transparent outline-none"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-0 left-0 whitespace-pre text-transparent"
                >
                  {input}
                  <span className="caret" />
                </span>
              </div>
            </div>

            {hint.length ? (
              <p className="mt-1 flex flex-wrap gap-x-4 text-muted-foreground">
                {hint.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </p>
            ) : null}
          </>
        ) : null}

        <div ref={endRef} />
      </div>

      <div className="border-t border-border/70 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-2 hidden items-center gap-1.5 sm:inline-flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
            </span>
            <span className="label">open to work</span>
          </span>
          {CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => submit(c)}
              className="rounded-md border border-border/80 px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-lime/60 hover:text-lime"
            >
              {c}
            </button>
          ))}
          <a
            href="/page"
            className="ml-auto rounded-md border border-border/80 px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-lime/60 hover:text-lime"
          >
            read as a page
          </a>
        </div>
      </div>
    </div>
  );
}

function Output({ lines }: { lines: Line[] }) {
  return (
    <div className="mt-1">
      {lines.map((l, i) => {
        if (l.kind === "gap") return <div key={i} className="h-2.5" />;
        if (l.kind === "logo") return <Logo key={i} />;
        if (l.kind === "kv")
          return (
            <p key={i} className="flex flex-wrap gap-x-3">
              <span className="w-[7rem] shrink-0 text-lime/90 sm:w-[10.5rem]">{l.key}</span>
              <span className="min-w-0 flex-1 text-foreground/90">{l.value}</span>
            </p>
          );
        if (l.kind === "link")
          return (
            <p key={i}>
              <a
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noreferrer" : undefined}
                className="text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime"
              >
                {l.text}
              </a>
            </p>
          );
        return (
          <p
            key={i}
            className={
              l.tone === "dim"
                ? "text-muted-foreground"
                : l.tone === "accent"
                  ? "text-lime"
                  : l.tone === "warn"
                    ? "text-warn"
                    : "text-foreground/90"
            }
          >
            {l.text}
          </p>
        );
      })}
    </div>
  );
}

/** Window chrome, so it reads as a terminal on sight. */
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-[calc(100svh-3rem)] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-background/85 shadow-2xl shadow-black/60 backdrop-blur-sm">
      <div className="flex shrink-0 items-center gap-3 border-b border-border/70 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-lime/80" />
          <span className="size-2.5 rounded-full bg-muted-foreground/35" />
          <span className="size-2.5 rounded-full bg-muted-foreground/20" />
        </span>
        <p className="font-mono text-[11.5px] text-muted-foreground">
          {her.name.toLowerCase().replace(/ /g, "-")} — zsh — 80×24
        </p>
        <a
          href="/page"
          className="ml-auto font-mono text-[11px] text-muted-foreground transition-colors hover:text-lime"
        >
          /page
        </a>
      </div>
      {children}
    </div>
  );
}
