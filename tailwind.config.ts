import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0f1b3d",
          light: "#1c2c56",
          dark: "#0a1329",
        },
        gold: {
          DEFAULT: "#c9a227",
          light: "#dab949",
          dark: "#a5831c",
        },
        paper: "#faf8f4",
        parchment: "#f3efe6",
        ink: "#1a1d29",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
  },
  plugins: [],
};

export default config;
