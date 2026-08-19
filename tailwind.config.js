/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Blueprint navy — the drafting-table backdrop, not near-black.
        blue: {
          950: "#070f1f",
        },
        void: "#0b1526",
        surface: "#0f1c33",
        surface2: "#142441",
        line: "#1e3157",
        line2: "#2a4270",
        paper: "#eef3fb",
        bone: "#eef3fb",
        mute: "#8ea3c7",
        mute2: "#5b6f92",
        // Cyan is structural (grid, rules, linework) — not the interactive accent.
        cyan: "#4fd6ff",
        // Amber is the single interactive/annotation accent.
        signal: "#f2a63c",
        signalDim: "#8a6427",
        mint: "#5fd1a0",
        coral: "#e8664b",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        stampIn: {
          "0%": { opacity: 0, transform: "rotate(-8deg) scale(0.9)" },
          "100%": { opacity: 1, transform: "rotate(-8deg) scale(1)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        stampIn: "stampIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      },
    },
  },
  plugins: [],
};
