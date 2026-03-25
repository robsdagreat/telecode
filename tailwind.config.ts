import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        mono: ["'Fira Code'", "'JetBrains Mono'", "monospace"],
      },
      colors: {
        bg:      "#09090f",
        card:    "#12121e",
        card2:   "#1a1a2e",
        border:  "#1e1e3a",
        accent:  "#6366f1",
        accentB: "#818cf8",
        gold:    "#fbbf24",
        success: "#4ade80",
        danger:  "#f87171",
        muted:   "#64748b",
      },
    },
  },
  plugins: [],
};

export default config;
