"use client";

import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { also, builds, education, experience, her, toolbox } from "@/lib/content";
import { Tile } from "@/components/bento/tile";
import { TerminalTile } from "@/components/bento/terminal-tile";
import { ProjectTile } from "@/components/bento/project-tile";
import { Badge } from "@/components/ui/badge";

const marquee = [
  "Python",
  "FastAPI",
  "TypeScript",
  "PostgreSQL",
  "MCP",
  "LangGraph",
  "Docker",
  "AWS",
  "Redis",
  "MongoDB",
  "WebSockets",
  "Neo4j",
  "pygame",
  "Linux",
];

export function Wall() {
  return (
    <div id="top" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {/* who */}
      <Tile delay={0} className="sm:col-span-2 lg:row-span-2">
        <p className="label flex items-center gap-2">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          open to work
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">{her.name}</h1>
        <p className="mt-2 text-sm text-primary">{her.role}</p>

        <p className="mt-6 text-balance text-xl leading-snug sm:text-2xl">{her.logline}</p>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
          {her.sub}
        </p>

        <dl className="mt-auto grid grid-cols-3 gap-4 pt-8">
          {[
            { v: "16", k: "public repos" },
            { v: "1 yr", k: "shipping in prod" },
            { v: "2026", k: "cs graduate" },
          ].map((s) => (
            <div key={s.k}>
              <dd className="text-2xl font-semibold tracking-tight text-primary">{s.v}</dd>
              <dt className="mt-0.5 font-mono text-[10px] text-muted-foreground">{s.k}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-5">
          <a
            href={her.links.email}
            className="inline-flex items-center gap-2 font-mono text-xs text-foreground transition-colors hover:text-primary"
          >
            <Mail className="size-3.5 text-primary" />
            {her.email}
          </a>
          <a
            href={her.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="size-3.5" />
            github
          </a>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {her.location}
          </span>
        </div>
      </Tile>

      <TerminalTile delay={0.06} />

      {/* two small stat tiles stacked */}
      <div className="grid gap-3 sm:grid-rows-2 lg:row-span-2">
        <Tile delay={0.1} className="justify-center">
          <p className="label">most recently</p>
          <p className="mt-2 text-[15px] font-medium leading-tight">SDE Intern</p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            Fika AI Research · 2024 to 2025
          </p>
        </Tile>
        <Tile delay={0.14}>
          <a
            href={her.resume}
            target="_blank"
            rel="noreferrer"
            className="flex h-full flex-col justify-center"
          >
            <FileText className="size-4 text-primary" />
            <p className="mt-3 text-[15px] font-medium leading-tight">Résumé</p>
            <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
              one page, pdf
              <ArrowUpRight className="size-3" />
            </p>
          </a>
        </Tile>
      </div>

      {/* the work */}
      {builds.map((b, i) => (
        <ProjectTile
          key={b.slug}
          build={b}
          delay={0.18 + i * 0.04}
          className="min-h-[12.5rem] sm:col-span-2"
        />
      ))}

      {/* experience */}
      <Tile delay={0.34} className="sm:col-span-2 lg:col-span-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-lg font-medium tracking-tight">
            {experience.org}
            <span className="ml-2.5 font-mono text-[10.5px] font-normal text-primary">
              {experience.role}
            </span>
          </h2>
          <span className="font-mono text-[10.5px] text-muted-foreground">{experience.period}</span>
        </div>
        <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {experience.points.map((p) => (
            <li key={p} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/80" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Tile>

      {/* marquee */}
      <Tile delay={0.38} interactive={false} className="sm:col-span-2 lg:col-span-4">
        <div className="w-full max-w-full min-w-0 overflow-hidden">
          <div className="marquee-track gap-8">
          {[...marquee, ...marquee].map((m, i) => (
            <span
              key={`${m}-${i}`}
              className="whitespace-nowrap font-mono text-[13px] text-muted-foreground"
            >
              {m}
              <span className="ml-8 text-primary/60">/</span>
            </span>
            ))}
          </div>
        </div>
      </Tile>

      {/* toolbox */}
      <Tile delay={0.42} id="kit" className="sm:col-span-2">
        <p className="label">toolbox</p>
        <dl className="mt-4 space-y-3">
          {toolbox.map((g) => (
            <div key={g.group}>
              <dt className="text-[12px] font-medium">{g.group}</dt>
              <dd className="mt-1 flex flex-wrap gap-1">
                {g.items.map((i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="rounded-md font-mono text-[10px] font-normal"
                  >
                    {i}
                  </Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Tile>

      {/* also built + education */}
      <Tile delay={0.46} className="sm:col-span-2">
        <p className="label">also built</p>
        <ul className="mt-4 space-y-2">
          {also.map((a) => (
            <li key={a} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" />
              <span>{a}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <p className="label">education</p>
          <p className="mt-2 text-[14px] font-medium leading-tight">{education.school}</p>
          <p className="mt-0.5 font-mono text-[10.5px] text-muted-foreground">
            {education.degree} · {education.period}
          </p>
          <p className="mt-0.5 font-mono text-[10.5px] text-muted-foreground">{education.place}</p>
        </div>
      </Tile>

      {/* contact */}
      <Tile delay={0.5} className="sm:col-span-2 lg:col-span-4">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&apos;s build something
            </h2>
            <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
              Open to backend and AI engineering roles, and to any conversation that starts with how
              something actually works.
            </p>
          </div>
          <a
            href={her.links.email}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-4" />
            Say hello
          </a>
        </div>
      </Tile>
    </div>
  );
}
