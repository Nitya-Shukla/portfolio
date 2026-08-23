"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Build } from "@/lib/content";
import { Tile } from "@/components/bento/tile";
import { Visual } from "@/components/bento/visuals";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

/** A project on the wall. Click it and the detail comes to you. */
export function ProjectTile({
  build,
  delay = 0,
  className,
}: {
  build: Build;
  delay?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tile
        delay={delay}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`cursor-pointer text-left ${className ?? ""}`}
      >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="label">{build.kicker}</p>
              <h3 className="mt-1.5 text-lg font-medium tracking-tight">{build.name}</h3>
            </div>
            <Plus className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
            {build.teaser}
          </p>

          <div className="mt-auto flex items-end justify-between gap-4 pt-5">
            <p className="font-mono text-[10px] text-muted-foreground">
              {build.stack.slice(0, 3).join(" · ")}
            </p>
            <div className="opacity-80 transition-opacity group-hover:opacity-100">
              <Visual kind={build.plate} />
            </div>
          </div>
      </Tile>

      <DialogContent className="max-h-[85svh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <p className="label">{build.kicker}</p>
          <DialogTitle className="text-2xl font-medium tracking-tight">{build.name}</DialogTitle>
          <DialogDescription className="text-[14.5px] leading-relaxed">
            {build.premise}
          </DialogDescription>
        </DialogHeader>

        <ul className="mt-2 space-y-2.5">
          {build.points.map((p) => (
            <li key={p} className="flex gap-3 text-[14px] leading-relaxed">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 border-l-2 border-primary/70 pl-4 text-[14px] leading-relaxed text-muted-foreground">
          {build.close}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {build.stack.map((s) => (
            <Badge key={s} variant="secondary" className="rounded-md font-mono text-[10.5px]">
              {s}
            </Badge>
          ))}
          {build.href ? (
            <a
              href={build.href}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-1 font-mono text-[11.5px] text-primary hover:underline"
            >
              open on github
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : (
            <span className="ml-auto font-mono text-[11px] text-muted-foreground">
              {build.hrefNote}
            </span>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
