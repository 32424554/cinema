import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0D0D0D",
        surface: "#1A1A1A",   
        gold: "#D4AF37",
        velvet: "#8B0000",
        wood: "#2E1F18",
        neon: {
          cyan: "#00E5FF",
          violet: "#7C4DFF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
