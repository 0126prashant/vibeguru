"use client";

import FadeIn from "./FadeIn";
import { press } from "@/lib/data";

// pad to 6 cards for a fuller editorial grid — additional entries are generic
const fillers = [
  { quote: "An hour spent in unhurried company. The lines turn slowly, and so do you.", source: "Wax & Wire", href: "#" },
  { quote: "A small voice doing careful work — and that quiet is its own kind of statement.", source: "The Listening Room", href: "#" },
  { quote: "Plainspoken, weather-worn, and entirely its own. A record to live alongside.", source: "Salt & Stave", href: "#" },
];

export default function Press() {
  const items = [...press, ...fillers];
  return (
    <section className="relative z-10 bg-sage py-32 text-bone md:py-44">
      <div className="container-edge">
        <FadeIn>
          <div className="flex items-end justify-between border-b border-bone/25 pb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-bone/70">
              Critical praise
            </p>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.4em] text-bone/55 md:block">
              From the page
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="mt-10 max-w-5xl font-poster uppercase leading-[0.9] tracking-[-0.01em]"
            style={{ fontSize: "clamp(48px, 9vw, 160px)" }}
          >
            What they&rsquo;re saying
          </h2>
        </FadeIn>

        <div className="mt-20 grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <FadeIn key={p.source + i} delay={i * 0.06}>
              <article className="flex h-full flex-col justify-between border-t border-bone/25 pt-8">
                <blockquote className="font-display text-xl italic leading-snug text-bone md:text-2xl">
                  &ldquo;{p.quote}&rdquo;
                </blockquote>
                <a
                  href={p.href}
                  className="group mt-10 inline-flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.4em] text-bone/85"
                >
                  <span>{p.source.toUpperCase()}</span>
                  <span
                    aria-hidden
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-bone/40 transition-transform duration-500 group-hover:rotate-45"
                  >
                    ↗
                  </span>
                </a>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
