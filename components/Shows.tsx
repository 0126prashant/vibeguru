"use client";

import { motion, useReducedMotion } from "framer-motion";
import { shows } from "@/lib/data";
import FadeIn from "./FadeIn";

function formatRow(iso: string) {
  const d = new Date(iso);
  return {
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: d.getDate().toString().padStart(2, "0"),
    weekday: d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
  };
}

export default function Shows() {
  const reduced = useReducedMotion();
  return (
    <section id="shows" className="container-edge mt-32 md:mt-48">
      <FadeIn>
        <div className="flex items-end justify-between border-b border-ink/15 pb-6">
          <h2 className="font-display text-5xl md:text-7xl">
            On the road<span className="text-rust">.</span>
          </h2>
          <span className="eyebrow hidden md:block">
            {shows.length} confirmed dates
          </span>
        </div>
      </FadeIn>

      <ul className="mt-2">
        {shows.map((s, i) => {
          const { month, day, weekday } = formatRow(s.date);
          return (
            <motion.li
              key={s.date + s.city}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="group relative border-b border-ink/15"
            >
              <a
                href={s.ticket}
                className="grid grid-cols-12 items-center gap-4 py-6 transition-colors duration-500 md:py-7"
              >
                {/* hover sweep */}
                <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-700 ease-soft group-hover:scale-x-100" />
                <span className="relative col-span-3 font-mono text-[11px] uppercase tracking-widest2 text-ink/70 transition-colors duration-500 group-hover:text-cream/80 md:col-span-2">
                  {weekday}
                </span>
                <span className="relative col-span-3 font-display text-2xl text-ink transition-colors duration-500 group-hover:text-cream md:col-span-2 md:text-3xl">
                  {month} {day}
                </span>
                <span className="relative col-span-6 font-display text-xl text-ink transition-colors duration-500 group-hover:text-cream md:col-span-5 md:text-2xl">
                  {s.city}
                </span>
                <span className="relative col-span-12 font-display text-base italic text-ink/70 transition-colors duration-500 group-hover:text-cream/80 md:col-span-3 md:text-right md:text-lg">
                  {s.venue}
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
