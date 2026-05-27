"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

export default function ScrollBadge() {
  const { scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);

  // Hide once user is essentially at the footer
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setHidden(v > 0.96);
  });

  const dotY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? 12 : 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
      style={{ mixBlendMode: "difference" }}
    >
      <div className="flex items-center gap-3 rounded-full border border-bone/40 bg-transparent px-4 py-2 text-bone">
        <span className="font-mono text-[9px] uppercase tracking-[0.35em]">
          Scroll
        </span>
        <div className="relative h-5 w-[1px] bg-bone/40">
          <motion.span
            style={{ y: dotY }}
            className="absolute left-1/2 top-0 block h-1 w-1 -translate-x-1/2 rounded-full bg-bone"
          />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.35em]">
          ↓
        </span>
      </div>
    </motion.div>
  );
}
