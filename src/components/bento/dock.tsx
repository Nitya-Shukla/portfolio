"use client";

import { FileText, Home, Mail, Wrench } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { her } from "@/lib/content";

const items = [
  { href: "#top", label: "Top", Icon: Home },
  { href: "#kit", label: "Toolbox", Icon: Wrench },
  { href: her.resume, label: "Résumé", Icon: FileText, out: true },
  { href: her.links.github, label: "GitHub", Icon: Github, out: true },
  { href: her.links.email, label: "Email", Icon: Mail },
];

/** A small dock. Hover an icon and it says what it is. */
export function Dock() {
  return (
    <nav
      aria-label="Shortcuts"
      className="fixed inset-x-0 bottom-5 z-50 mx-auto flex w-fit items-center gap-1 rounded-2xl border border-border/80 bg-card/80 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-md"
    >
      {items.map(({ href, label, Icon, out }) => (
        <a
          key={label}
          href={href}
          target={out ? "_blank" : undefined}
          rel={out ? "noreferrer" : undefined}
          title={label}
          className="group relative grid size-10 place-items-center rounded-xl text-muted-foreground transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-primary"
        >
          <Icon className="size-4" />
          <span className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 font-mono text-[10px] opacity-0 transition-opacity group-hover:opacity-100">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
