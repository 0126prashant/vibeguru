import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coal: "#0D0D0D",
        bone: "#E4E1DA",
        charcoal: "#262626",
        dusk: "#5F858C",
        plum: "#6B3043",
        ochre: "#C46D3B",
        sage: "#5D6E5A",
        mist: "#F2EFE9",
        ash: "#1A1A1A",
        // backwards-compat aliases used by older sections
        cream: "#E4E1DA",
        paper: "#ebe1cf",
        ink: "#0D0D0D",
        night: "#0D0D0D",
        muted: "#6e655a",
        rust: "#C46D3B",
        moss: "#5D6E5A",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        poster: ["var(--font-poster)", "Impact", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.4em",
        hero: "0.18em",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
