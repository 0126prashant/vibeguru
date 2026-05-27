"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { blurDataURL } from "@/lib/blur";

export type AlbumSectionProps = {
  title: string;
  year: string;
  format?: string;
  cover: string;
  bg: string;
  fg?: string;
  nextBg?: string;
};

export default function AlbumSection({
  title,
  year,
  format = "LP",
  cover,
  bg,
  fg = "#E4E1DA",
  nextBg,
}: AlbumSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const circleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1, 1.03]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  const artRotate = useTransform(scrollYProgress, [0, 1], [3, -3]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
      className="relative z-10 flex min-h-[100svh] flex-col overflow-hidden"
      style={{ background: bg, color: fg }}
    >
      <div className="relative flex flex-1 items-center justify-center px-6 py-24 md:py-28">
        <div className="relative flex w-full flex-col items-center text-center">
          {/* Artist chip */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 inline-block px-4 py-2 font-poster text-[11px] uppercase tracking-[0.2em]"
            style={{
              background: "rgba(13,13,13,0.35)",
              color: fg,
            }}
          >
            Vibe Guru
          </motion.span>

          {/* Title — sits above and overlaps the top of the circle */}
          <motion.h2
            style={{ y: titleY, opacity: titleOpacity }}
            className="relative z-20 mt-8 max-w-5xl font-poster uppercase leading-[0.9] tracking-[-0.01em]"
          >
            <span style={{ fontSize: "clamp(46px, 8vw, 140px)" }} className="block">
              {title}
            </span>
          </motion.h2>

          {/* Circle frame with LP / Year / artwork / DISCOVER inside */}
          <div
            className="relative mt-[-2vh] flex aspect-square items-center justify-center md:mt-[-4vh]"
            style={{ width: "min(78vmin, 720px)" }}
          >
            {/* Ring */}
            <motion.div
              style={{ scale: circleScale, rotate: ringRotate }}
              className="absolute inset-0"
            >
              <div
                className="h-full w-full rounded-full border"
                style={{ borderColor: fg, opacity: 0.4 }}
              />
              <span
                aria-hidden
                className="absolute left-1/2 top-0 block h-3 w-px -translate-x-1/2 -translate-y-1/2"
                style={{ background: fg, opacity: 0.6 }}
              />
            </motion.div>

            {/* LP label — inside circle, left edge at midline */}
            <span
              className="absolute left-[6%] top-1/2 -translate-y-1/2 font-display italic"
              style={{
                opacity: 0.75,
                fontSize: "clamp(14px, 1.4vw, 22px)",
              }}
            >
              {format}
            </span>
            {/* Year label — inside circle, right edge at midline */}
            <span
              className="absolute right-[6%] top-1/2 -translate-y-1/2 font-display italic"
              style={{
                opacity: 0.75,
                fontSize: "clamp(14px, 1.4vw, 22px)",
              }}
            >
              {year}
            </span>

            {/* Centered stack: small artwork + DISCOVER */}
            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                style={{
                  rotate: artRotate,
                  width: "min(22vmin, 200px)",
                  height: "min(22vmin, 200px)",
                }}
                className="relative overflow-hidden shadow-xl"
              >
                <Image
                  src={cover}
                  alt={title}
                  fill
                  sizes="(min-width: 1024px) 200px, 22vmin"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  className="object-cover"
                />
              </motion.div>

              <a
                href="#"
                className="group mt-8 inline-flex flex-col items-center font-poster uppercase tracking-[-0.005em]"
                style={{
                  fontSize: "clamp(22px, 2.6vw, 42px)",
                  color: fg,
                }}
              >
                <span>Discover</span>
                <span
                  aria-hidden
                  className="mt-2 block h-px w-full transition-all duration-500 group-hover:w-[120%]"
                  style={{ background: fg, opacity: 0.85 }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent strip — bleeds into the next album's color */}
      {nextBg && (
        <div
          className="h-6 w-full md:h-7"
          style={{ background: nextBg }}
          aria-hidden
        />
      )}
    </section>
  );
}
