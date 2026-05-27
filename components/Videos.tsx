"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { videos } from "@/lib/data";
import FadeIn from "./FadeIn";
import { blurDataURL } from "@/lib/blur";

export default function Videos() {
  return (
    <section id="videos" className="relative z-10 bg-mist py-32 text-charcoal md:py-44">
      <div className="container-edge">
        <FadeIn>
          <div className="flex items-end justify-between border-b border-charcoal/15 pb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-charcoal/70">
              On film
            </p>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.4em] text-charcoal/55 md:block">
              A small reel
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="mt-10 max-w-5xl font-poster uppercase leading-[0.9] tracking-[-0.01em]"
            style={{ fontSize: "clamp(48px, 9vw, 160px)" }}
          >
            Sessions &amp; videos
          </h2>
        </FadeIn>

        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {videos.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.06}>
              <VideoCard {...v} index={i} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoCard({
  title,
  thumb,
  year,
  type,
  index,
}: {
  title: string;
  thumb: string;
  year: string;
  type: string;
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const x = useSpring(mx, { stiffness: 220, damping: 22, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 22, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    mx.set(-200);
    my.set(-200);
  };

  // Stagger the layout — odd cards pulled down for an editorial offset
  const offsetClass = index % 2 === 1 ? "md:mt-24" : "";

  return (
    <a
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="hover"
      href="#"
      className={`group relative block ${offsetClass}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal/10">
        <Image
          src={thumb}
          alt={title}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-coal/0 transition-colors duration-500 group-hover:bg-coal/30" />

        {/* trailing WATCH chip */}
        <motion.span
          aria-hidden
          style={{ x, y }}
          className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coal px-5 py-2 font-mono text-[11px] uppercase tracking-[0.45em] text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          ▶ Watch
        </motion.span>

        {/* corner meta */}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-bone">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em]">
            {type}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.4em]">
            {year}
          </span>
        </div>
      </div>

      <h3 className="mt-6 font-poster uppercase leading-[0.95] tracking-tight text-charcoal" style={{ fontSize: "clamp(24px, 2.6vw, 40px)" }}>
        {title}
      </h3>
    </a>
  );
}
