import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: "#F45B5B", // Approximate red from SkillShikshya
        },
        "black-900": "#0A0A0B",
        "base-white": "#FAFAFA",
      },
      fontFamily: {
        nohemi: ["var(--font-nohemi)", "sans-serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "bounce-smooth": "bounce-smooth var(--bounce-duration, 3s) ease-in-out infinite var(--bounce-delay, 0s)",
      },
      keyframes: {
        "bounce-smooth": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(calc(-1 * var(--bounce-height, 10px)))" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
