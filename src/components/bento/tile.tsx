"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * The shell every tile shares: a soft card that lights up where the cursor is,
 * and rises into place on first paint.
 */
export function Tile({
  children,
  className,
  delay = 0,
  interactive = true,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  interactive?: boolean;
} & React.ComponentProps<typeof motion.div>) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        if (!interactive) return;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "tile group flex min-w-0 flex-col p-5",
        interactive && "hover:-translate-y-0.5 hover:border-primary/40",
        className,
      )}
      {...rest}
    >
      {interactive ? <span className="tile-glow group-hover:opacity-100" aria-hidden /> : null}
      <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
    </motion.div>
  );
}
