"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Build } from "@/lib/content";
import { Plate } from "@/components/scene/plate";

/** One build, held on screen while you read it, with its plate behind. */
export function Chapter({ build }: { build: Build }) {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  const plateOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0, 0.75, 0.75, 0]);
  const plateScale = useTransform(scrollYProgress, [0, 1], [1.1, 0.94]);
  const textY = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <div ref={wrap} id={build.slug} className="relative scroll-mt-12 lg:min-h-[195vh]">
      <div className="relative flex items-center overflow-hidden py-20 lg:sticky lg:top-12 lg:h-[calc(100svh-3rem)] lg:py-0">
        <motion.div
          style={{ opacity: plateOpacity, scale: plateScale }}
          className="pointer-events-none absolute inset-0"
        >
          <Plate mode={build.plate} progressRef={progress} />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-film to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-film to-transparent" />

        <motion.div style={{ y: textY }} className="relative mx-auto w-full max-w-3xl px-5 sm:px-8">
          <p className="label flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rule w-8" />
            chapter {build.index} · {build.kicker}
          </p>

          <h2 className="mt-[1.6vh] font-display text-[clamp(2rem,min(7vw,6vh),4.25rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em]">
            {build.name}
          </h2>

          <p className="mt-[1.8vh] max-w-2xl text-[clamp(12.5px,1.8vh,15.5px)] leading-relaxed text-muted-foreground">
            {build.premise}
          </p>

          <ul className="mt-[2.2vh] max-w-2xl space-y-[1.2vh]">
            {build.points.map((pt, i) => (
              <motion.li
                key={pt}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                data-cut
                className="flex gap-3 text-[clamp(12px,1.72vh,14.5px)] leading-relaxed"
              >
                <span className="mt-2 h-px w-4 shrink-0 bg-primary/80" />
                <span>{pt}</span>
              </motion.li>
            ))}
          </ul>

          <p className="mt-[2.2vh] max-w-2xl border-l-2 border-violet/70 pl-4 text-[clamp(12.5px,1.8vh,15px)] leading-relaxed">
            {build.close}
          </p>

          <div className="mt-[2vh] flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {build.stack.map((s) => (
              <span key={s} className="font-mono text-[10.5px] text-muted-foreground">
                {s}
              </span>
            ))}
            {build.href ? (
              <a
                href={build.href}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-primary transition-colors hover:text-foreground"
              >
                repository
                <ArrowUpRight className="size-3" />
              </a>
            ) : (
              <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                {build.hrefNote}
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
