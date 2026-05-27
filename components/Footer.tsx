"use client";

import FadeIn from "./FadeIn";
import { contacts, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-10 grid grid-cols-1 bg-coal text-bone md:grid-cols-12"
    >
      {/* Left: rich black with contact blocks */}
      <div className="col-span-1 px-6 py-24 md:col-span-7 md:px-16 md:py-32 lg:px-24">
        {/* Social row */}
        <FadeIn>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-bone/15 pb-8 md:justify-start">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="hover-underline font-mono text-[11px] uppercase tracking-[0.4em] text-bone/75"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="mt-16 max-w-3xl font-poster uppercase leading-[0.86] tracking-[-0.01em]"
            style={{ fontSize: "clamp(48px, 8vw, 140px)" }}
          >
            Get in
            <br />
            touch
          </h2>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2">
          {contacts.map((c, i) => (
            <FadeIn key={c.label} delay={0.15 + i * 0.06}>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-bone/55">
                  {c.label}
                </p>
                <p
                  className="mt-4 font-poster uppercase leading-[0.95] tracking-tight text-bone"
                  style={{ fontSize: "clamp(22px, 2.4vw, 36px)" }}
                >
                  {c.name}
                </p>
                <a
                  href={`mailto:${c.email}`}
                  className="hover-underline mt-3 inline-block font-display text-lg italic text-bone/80"
                >
                  {c.email}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Right: dark grey panel with newsletter + mailing address */}
      <div className="relative col-span-1 bg-ash px-6 py-24 md:col-span-5 md:px-12 md:py-32 lg:px-16">
        <FadeIn>
          <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-bone/55">
            Newsletter
          </p>
          <h3 className="mt-6 max-w-md font-display text-3xl leading-[1.15] text-bone md:text-4xl">
            A letter, <span className="italic text-ochre">every so often</span>.
          </h3>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex max-w-md items-center border-b border-bone/40 pb-3"
          >
            <input
              type="email"
              required
              placeholder="your@kitchen-table.com"
              className="w-full bg-transparent font-display text-lg italic text-bone placeholder:text-bone/40 focus:outline-none"
            />
            <button
              type="submit"
              className="ml-4 shrink-0 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/85 transition-colors hover:text-ochre"
            >
              Subscribe →
            </button>
          </form>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-20">
            <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-bone/55">
              Mailing address
            </p>
            <p className="mt-4 font-display text-xl leading-relaxed text-bone">
              P.O. Box 412
              <br />
              Eugene, OR 97401
              <br />
              United States
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-20 flex items-end justify-between border-t border-bone/15 pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-bone/55">
              © {new Date().getFullYear()} Vibe Guru
            </p>
            <a
              href="#top"
              className="hover-underline font-mono text-[10px] uppercase tracking-[0.4em] text-bone/75"
            >
              Back to top ↑
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Giant marquee name across the bottom */}
      <div className="col-span-1 overflow-hidden border-t border-bone/15 py-10 md:col-span-12">
        <div className="marquee-track flex whitespace-nowrap font-poster uppercase leading-none text-bone/90" style={{ fontSize: "clamp(80px, 18vw, 320px)" }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex items-center gap-12 px-6">
              vibe guru <span className="text-ochre">✺</span> vibe guru{" "}
              <span className="text-ochre">✺</span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
