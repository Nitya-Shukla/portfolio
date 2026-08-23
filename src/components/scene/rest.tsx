"use client";

import { motion } from "motion/react";
import { FileText, Mail } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { also, builds, education, experience, her, toolbox } from "@/lib/content";
import { Chapter } from "@/components/scene/chapter";

function Cut({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      data-cut
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Head({ label, title }: { label: string; title: string }) {
  return (
    <Cut className="mb-10">
      <p className="label flex items-center gap-3">
        <span className="rule w-8" />
        {label}
      </p>
      <h2 className="mt-3 font-display text-[clamp(1.9rem,5vw,3.4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.02em]">
        {title}
      </h2>
    </Cut>
  );
}

export function Builds() {
  return (
    <div id="builds" className="scroll-mt-12">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8">
        <Head label="act one" title="Four things I built" />
        <Cut>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            An agent with hands, a server with no framework under it, a game that guesses, and the
            loop where all of it started.
          </p>
        </Cut>
      </div>
      {builds.map((b) => (
        <Chapter key={b.slug} build={b} />
      ))}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-12 py-24 sm:py-28">
      <Head label="act two" title="Where I have worked" />
      <Cut>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-xl font-medium tracking-tight">{experience.org}</h3>
          <span className="font-mono text-[11px] text-muted-foreground">{experience.period}</span>
        </div>
        <p className="mt-1 text-sm text-primary">{experience.role}</p>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {experience.line}
        </p>
        <ul className="mt-5 max-w-2xl space-y-2.5">
          {experience.points.map((p) => (
            <li key={p} className="flex gap-3 text-[14.5px] leading-relaxed">
              <span className="mt-2 h-px w-4 shrink-0 bg-primary/70" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Cut>

      <Cut delay={0.08} className="mt-14">
        <p className="label">also built</p>
        <ul className="mt-4 max-w-2xl space-y-2">
          {also.map((a) => (
            <li key={a} className="flex gap-3 text-[14.5px] leading-relaxed text-muted-foreground">
              <span className="mt-2 h-px w-4 shrink-0 bg-violet/70" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </Cut>
    </section>
  );
}

export function Kit() {
  return (
    <section id="kit" className="scroll-mt-12 py-24 sm:py-28">
      <Head label="act three" title="What I reach for" />
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {toolbox.map((g, i) => (
          <Cut key={g.group} delay={i * 0.04}>
            <div className="border-t border-border pt-4">
              <dt className="text-[13px] font-medium">{g.group}</dt>
              <dd className="mt-2 flex flex-wrap gap-x-2.5 gap-y-1">
                {g.items.map((it) => (
                  <span key={it} className="font-mono text-[10.5px] text-muted-foreground">
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          </Cut>
        ))}
      </dl>

      <Cut delay={0.1} className="mt-14">
        <div className="border-t border-border pt-4">
          <p className="label">studying</p>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-base font-medium tracking-tight">{education.school}</h3>
            <span className="font-mono text-[11px] text-muted-foreground">{education.period}</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {education.degree} · {education.place}
          </p>
        </div>
      </Cut>
    </section>
  );
}

export function EndCard() {
  return (
    <footer id="contact" className="scroll-mt-12 border-t border-border py-24 sm:py-32">
      <Cut>
        <p className="label">end card</p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,6.5vw,4.75rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em]">
          Say hello
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Open to backend and AI engineering roles, and to any conversation that starts with how
          something actually works.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={her.links.email}
            className="inline-flex items-center gap-2 border-b border-primary/70 pb-0.5 font-mono text-sm text-primary transition-colors hover:border-primary"
          >
            <Mail className="size-4" />
            {her.email}
          </a>
          <a
            href={her.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <FileText className="size-3.5" />
            résumé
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
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3">
          <p className="label">fin</p>
          <p className="font-mono text-[10.5px] text-muted-foreground">
            drawn in code, no stock art
          </p>
        </div>
      </Cut>
    </footer>
  );
}
