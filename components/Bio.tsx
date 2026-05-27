"use client";

import Image from "next/image";
import { bioParagraphs } from "@/lib/data";
import FadeIn from "./FadeIn";
import { blurDataURL } from "@/lib/blur";

export default function Bio() {
  return (
    <section
      id="about"
      className="relative z-10 grid grid-cols-1 bg-bone text-charcoal md:grid-cols-12"
    >
      {/* Left: full-bleed vertical portrait, dark panel */}
      <div className="relative col-span-1 min-h-[60vh] bg-coal md:col-span-5 md:min-h-[100svh]">
        <Image
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85"
          alt="Vibe Guru, portrait"
          fill
          sizes="(min-width: 768px) 42vw, 100vw"
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover"
          style={{ filter: "grayscale(1) contrast(1.05) brightness(0.85)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal/40 via-transparent to-transparent" />
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-bone md:inset-x-10 md:bottom-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-70">
            Portrait — 2025
          </span>
          <span className="font-display text-base italic opacity-80">
            Vol. III
          </span>
        </div>
      </div>

      {/* Right: editorial prose */}
      <div className="col-span-1 px-6 py-24 md:col-span-7 md:px-16 md:py-32 lg:px-24">
        <FadeIn>
          <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-charcoal/65">
            A short biography
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="mt-8 font-poster uppercase leading-[0.9] tracking-[-0.01em]"
            style={{ fontSize: "clamp(48px, 7vw, 110px)" }}
          >
            Notes from <br />
            the margin
          </h2>
        </FadeIn>

        <div className="mt-14 max-w-2xl space-y-7">
          {bioParagraphs.map((p, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <p className="font-display text-xl leading-[1.6] text-charcoal/85 md:text-2xl md:leading-[1.55]">
                {p}
              </p>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <figure className="mt-16 max-w-xl border-l-2 border-ochre pl-6">
            <span
              aria-hidden
              className="block font-display text-5xl leading-none text-ochre/80"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 font-display text-xl italic leading-snug text-charcoal">
              I am only ever trying to write down what the kitchen sounds like
              when nobody is in it.
            </blockquote>
            <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.4em] text-charcoal/55">
              — From a tour journal, 2024
            </figcaption>
          </figure>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-charcoal/15 pt-10 md:grid-cols-3">
            <Stat label="Records" value="04" />
            <Stat label="Shows played" value="1,200+" />
            <Stat label="Cities" value="180" />
            <Stat label="Notebooks filled" value="37" />
            <Stat label="Songs catalogued" value="142" />
            <Stat label="Years on the road" value="11" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p
        className="font-poster uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(32px, 3vw, 52px)" }}
      >
        {value}
      </p>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.4em] text-charcoal/60">
        {label}
      </p>
    </div>
  );
}
