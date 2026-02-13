import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#b76e79",
          light: "#d4a5a5",
          dark: "#8b4d57",
        },
        charcoal: {
          DEFAULT: "#2c2c2c",
          light: "#4a4a4a",
          dark: "#1a1a1a",
        },
        surface: {
          DEFAULT: "#fafafa",
          muted: "#f5f5f5",
          border: "#e8e8e8",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
