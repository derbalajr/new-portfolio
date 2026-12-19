import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    // Replaced, not extended — these mirror the design artifact's media queries.
    screens: {
      sm: "480px",
      md: "720px",
      lg: "900px",
      xl: "1180px",
      "2xl": "1400px",
    },
    extend: {
      colors: {
        ground: "#0A0A0A",
        field: "#F4F4F1",
        signal: "#FFC81E",
        graphite: "#55554F",
        mute: "#B8B8B2",
        line: "#3A3A36",
      },
      fontFamily: {
        // The stacks are per language — see the --ff-* variables in
        // app/globals.css.
        display: ["var(--ff-display)"],
        sans: ["var(--ff-sans)"],
        mono: ["var(--ff-mono)"],
      },
      keyframes: {
        "draw-rule": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        "pulse-light": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        "draw-rule": "draw-rule 700ms ease-out both",
        "pulse-light": "pulse-light 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
