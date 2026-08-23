"use client";

import { motion } from "motion/react";
import { ArrowDown, FileText, Mail, MapPin } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { her } from "@/lib/content";

const rise = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export function TitleCard() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center py-24">
      <motion.p {...rise} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="label">
        {her.role} · {her.location}
      </motion.p>

      <motion.h1
        {...rise}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 font-display text-[clamp(3rem,12vw,9rem)] font-semibold uppercase leading-[0.88] tracking-[-0.03em]"
      >
        Nitya
        <br />
        <span className="text-primary">Shukla</span>
      </motion.h1>

      <motion.p
        {...rise}
        transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 max-w-2xl text-balance text-2xl leading-tight sm:text-4xl"
      >
        {her.logline}
      </motion.p>

      <motion.p
        {...rise}
        transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground"
      >
        {her.sub}
      </motion.p>

      <motion.div
        {...rise}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
      >
        <a
          href={her.links.email}
          className="inline-flex items-center gap-2 border-b border-primary/60 pb-0.5 font-mono text-xs text-primary transition-colors hover:border-primary"
        >
          <Mail className="size-3.5" />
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
        <a
          href={her.resume}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <FileText className="size-3.5" />
          résumé
        </a>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          {her.location}
        </span>
      </motion.div>

      <a href="#builds" className="label mt-20 inline-flex items-center gap-2 hover:text-foreground">
        <ArrowDown className="size-3.5 animate-bounce" />
        four things I built
      </a>
    </section>
  );
}
