"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FadeIn from "./FadeIn";
import { shows } from "@/lib/data";
import { blurDataURL } from "@/lib/blur";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function NextShow() {
  const next = shows[0];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      id="next-show"
      className="relative z-10 flex min-h-[85vh] items-center overflow-hidden bg-coal text-bone"
    >
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-0">
        <Image
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover"
          style={{ filter: "grayscale(1) brightness(0.45)" }}
        />
        <div className="absolute inset-0 bg-coal/55" />
      </motion.div>

      <div className="container-edge relative z-10 py-32 md:py-44">
        <FadeIn>
          <p className="font-mono text-[11px] uppercase tracking-[0.45em] text-bone/65">
            Next Show
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="mt-8 font-poster uppercase leading-[0.86] tracking-[-0.01em] text-bone"
            style={{ fontSize: "clamp(54px, 11vw, 200px)" }}
          >
            {next.city}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-10 max-w-3xl space-y-3 font-display text-xl leading-relaxed text-bone/85 md:text-2xl">
            <p>{next.venue}</p>
            <p className="text-bone/65">{formatDate(next.date)} — Doors 7:00pm</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <a
              href="#shows"
              className="group inline-flex items-center gap-4 border border-bone/55 px-9 py-4 font-mono text-[11px] uppercase tracking-[0.4em] text-bone transition-colors duration-500 hover:bg-bone hover:text-coal"
            >
              View all dates
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href={next.ticket}
              className="hover-underline font-mono text-[11px] uppercase tracking-[0.4em] text-bone/75"
            >
              Get tickets ↗
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
