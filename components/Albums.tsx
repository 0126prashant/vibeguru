"use client";

import { motion, useReducedMotion } from "framer-motion";
import AlbumSection from "./AlbumSection";
import { albums, shows } from "@/lib/data";

const BLOCK_COLORS: { bg: string; fg: string }[] = [
  { bg: "#5F858C", fg: "#E4E1DA" }, // Slate / teal
  { bg: "#6B3043", fg: "#E4E1DA" }, // Deep burgundy / plum
  { bg: "#C46D3B", fg: "#0D0D0D" }, // Ochre / terracotta
  { bg: "#5D6E5A", fg: "#E4E1DA" }, // Olive / sage
];

function formatRow(iso: string) {
  const d = new Date(iso);
  return {
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: d.getDate().toString().padStart(2, "0"),
    weekday: d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
  };
}

export default function Albums() {
  const reduced = useReducedMotion();

  return (
    <>
      <section id="albums" className="sr-only">
        <h2>The records</h2>
      </section>

      {albums.map((album, i) => {
        const { bg, fg } = BLOCK_COLORS[i % BLOCK_COLORS.length];
        // Bottom accent strip = next album's bg, or coal for the last block (bleeding into Shows).
        const nextBg =
          i + 1 < albums.length
            ? BLOCK_COLORS[(i + 1) % BLOCK_COLORS.length].bg
            : "#0D0D0D";
        return (
          <AlbumSection
            key={album.title}
            title={album.title}
            year={album.year}
            cover={album.cover}
            bg={bg}
            fg={fg}
            nextBg={nextBg}
          />
        );
      })}

      {/* All tour dates list — landing target for the VIEW ALL DATES button */}
      <section
        id="shows"
        className="relative z-10 bg-coal py-32 text-bone md:py-48"
      >
        <div className="container-edge">
          <div className="flex items-end justify-between border-b border-bone/15 pb-6">
            <h2
              className="font-poster uppercase leading-[0.9] tracking-[-0.01em]"
              style={{ fontSize: "clamp(48px, 8vw, 140px)" }}
            >
              On the road
            </h2>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.4em] text-bone/55 md:block">
              {shows.length} confirmed dates
            </span>
          </div>

          <ul className="mt-2">
            {shows.map((s, i) => {
              const { month, day, weekday } = formatRow(s.date);
              return (
                <motion.li
                  key={s.date + s.city}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                    delay: i * 0.04,
                  }}
                  className="group relative border-b border-bone/15"
                >
                  <a
                    href={s.ticket}
                    className="relative grid grid-cols-12 items-center gap-4 py-6 md:py-7"
                  >
                    {/* hover sweep */}
                    <span className="absolute inset-0 origin-left scale-x-0 bg-bone transition-transform duration-700 ease-soft group-hover:scale-x-100" />
                    <span className="relative col-span-3 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/65 transition-colors duration-500 group-hover:text-coal/70 md:col-span-2">
                      {weekday}
                    </span>
                    <span
                      className="relative col-span-3 font-poster uppercase leading-none tracking-tight text-bone transition-colors duration-500 group-hover:text-coal md:col-span-2"
                      style={{ fontSize: "clamp(24px, 3vw, 42px)" }}
                    >
                      {month} {day}
                    </span>
                    <span className="relative col-span-6 font-display text-xl text-bone transition-colors duration-500 group-hover:text-coal md:col-span-5 md:text-2xl">
                      {s.city}
                    </span>
                    <span className="relative col-span-12 font-display text-base italic text-bone/70 transition-colors duration-500 group-hover:text-coal/70 md:col-span-3 md:text-right md:text-lg">
                      {s.venue}
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
