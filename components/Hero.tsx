"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { blurDataURL } from "@/lib/blur";

const NAME = "VIBE GURU";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Background portrait drifts and dims as you scroll out.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.6, 0.1]);

  // Name slides up and fades.
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.85, 0]);

  // Eyebrows fade out earlier.
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <div ref={ref} className="relative h-[140vh]">
      <section
        id="top"
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-coal text-bone"
      >
        {/* Full-bleed background portrait */}
        <motion.div
          style={{ y: bgY, scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 z-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=2400&q=85"
            alt=""
            fill
            sizes="100vw"
            priority
            placeholder="blur"
            blurDataURL={blurDataURL}
            className="object-cover object-center"
            style={{
              filter: "grayscale(1) contrast(1.05) brightness(0.78)",
            }}
          />
          {/* Dark scrim for legibility */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(13,13,13,0.55) 0%, rgba(13,13,13,0.25) 35%, rgba(13,13,13,0.35) 65%, rgba(13,13,13,0.95) 100%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 80% at 50% 50%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.55) 100%)",
            }}
          />
        </motion.div>

        {/* Top eyebrow row */}
        <motion.div
          style={{ opacity: eyebrowOpacity }}
          className="container-edge relative z-10 pt-28 md:pt-32"
        >
          <div className="flex items-start justify-between gap-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow text-bone/70"
            >
              Songwriter — Pacific Northwest — Est. 2014
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="hidden max-w-xs text-right font-display text-sm italic leading-relaxed text-bone/80 md:block"
            >
              &ldquo;Quiet songs for loud rooms — a record of porches, petrol
              stations, and the long way home.&rdquo;
            </motion.p>
          </div>
        </motion.div>

        {/* Spacer */}
        <div className="relative z-10 flex-1" />

        {/* Giant condensed name pinned to the bottom */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-20 pb-8 md:pb-10"
        >
          <h1
            aria-label={NAME}
            className="select-none px-4 text-center font-poster uppercase leading-[0.82] tracking-[-0.015em] text-bone"
            style={{ fontSize: "clamp(56px, 17vw, 340px)" }}
          >
            {NAME.split("").map((ch, i) => (
              <motion.span
                key={`${ch}-${i}`}
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.4 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </h1>
        </motion.div>
      </section>
    </div>
  );
}
