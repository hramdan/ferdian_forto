import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#006495",
          container: "#4AA3E0",
          fixed: "#CBE6FF",
          light: "#8FCDFF",
          deep: "#003754",
        },
        secondary: {
          DEFAULT: "#735C00",
          container: "#FED130",
          yellow: "#FDD02F",
          dim: "#EDC21D",
        },
        tertiary: {
          DEFAULT: "#C0000C",
          container: "#FF6D5E",
          red: "#E52521",
        },
        andy: {
          sky: "#4AA3E0",
          skyDark: "#389DE6",
          skyLight: "#58B2F0",
        },
        toy: {
          denim: "#1D4ED8",
          lime: "#70BA37",
          midnight: "#1E293B",
          surface: "#F9F9FF",
        },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "Bricolage Grotesque", "sans-serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        "toy": "0 4px 0px 0px #1E293B",
        "toy-sm": "0 2px 0px 0px #1E293B",
        "toy-lg": "4px 6px 0px 0px #1E293B",
        "toy-yellow": "0 4px 0px 0px #735C00",
        "toy-red": "0 4px 0px 0px #6E0004",
        "toy-blue": "0 4px 0px 0px #003754",
      },
    },
  },
  plugins: [],
} satisfies Config;
