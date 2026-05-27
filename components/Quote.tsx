"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Quote() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 1, 1, 0.2]);

  return (
    <section
      ref={ref}
      className="relative z-10 flex min-h-[80vh] items-center justify-center bg-bone px-6 py-32 text-charcoal md:py-44"
    >
      <motion.div
        style={{ y, opacity }}
        className="mx-auto max-w-4xl text-center"
      >
        <span
          aria-hidden
          className="block font-display text-7xl leading-none text-charcoal/70 md:text-8xl"
        >
          &ldquo;
        </span>
        <blockquote className="mt-6 font-display text-3xl italic leading-[1.15] text-charcoal md:text-5xl md:leading-[1.1]">
          Music, poetry, and small observations aimed quietly at whatever part of
          the room is still listening.
        </blockquote>
        <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.4em] text-charcoal/55">
          — From a tour journal, winter 2024
        </p>
      </motion.div>
    </section>
  );
}
