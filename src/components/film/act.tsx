"use client";

import { motion } from "motion/react";

/** A cut to the next act: number, title, and a rule that draws itself. */
export function Act({
  id,
  numeral,
  title,
  children,
}: {
  id: string;
  numeral: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        data-cut
      >
        <p className="label flex items-center gap-3">
          <span className="hairline w-8" />
          {numeral}
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.9rem,5vw,3.5rem)] leading-[1.03] tracking-tight">
          {title}
        </h2>
      </motion.div>
      <div className="mt-10">{children}</div>
    </section>
  );
}

/** Fade-and-rise, used for every block below an act heading. */
export function Cut({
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
