"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#next-show", label: "Shows" },
  { href: "#albums", label: "Albums" },
  { href: "#videos", label: "Videos" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-soft"
      style={{ mixBlendMode: scrolled ? "normal" : "difference" }}
    >
      <div
        className={`absolute inset-0 transition-all duration-500 ease-soft ${
          scrolled ? "bg-bone/85 backdrop-blur-md" : "bg-transparent"
        }`}
      />
      <div className="container-edge relative flex h-16 items-center justify-between md:h-20">
        <a
          href="#top"
          className={`font-poster text-base uppercase tracking-[0.18em] transition-colors duration-500 ${
            scrolled ? "text-charcoal" : "text-bone"
          }`}
        >
          Vibe<span className="text-ochre">.</span>Guru
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`hover-underline font-mono text-[10px] uppercase tracking-[0.4em] transition-colors duration-500 ${
                scrolled ? "text-charcoal/80" : "text-bone"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-9 w-9 items-center justify-center md:hidden"
        >
          <span
            className={`block h-px w-6 transition-all duration-300 ${
              scrolled ? "bg-charcoal" : "bg-bone"
            } ${open ? "translate-y-0 rotate-45" : "-translate-y-1"}`}
          />
          <span
            className={`absolute block h-px w-6 transition-all duration-300 ${
              scrolled ? "bg-charcoal" : "bg-bone"
            } ${open ? "translate-y-0 -rotate-45" : "translate-y-1"}`}
          />
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden bg-bone/95 backdrop-blur transition-[max-height] duration-500 ease-soft ${
          open ? "max-h-96 border-t border-charcoal/10" : "max-h-0"
        }`}
      >
        <nav className="container-edge flex flex-col gap-5 py-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-poster text-3xl uppercase tracking-tight text-charcoal"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
