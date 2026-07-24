import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E2A2B",
        teal: {
          50: "#EAF4F3",
          100: "#CFE6E4",
          200: "#9FCCC8",
          300: "#6BAFA9",
          400: "#3F918C",
          500: "#1F6F6B",
          600: "#155956",
          700: "#0F4644",
          800: "#0B3433",
          900: "#082524",
        },
        coral: {
          50: "#FFF1EC",
          100: "#FFDCCF",
          200: "#FFB79E",
          300: "#FF8F6B",
          400: "#FA6E45",
          500: "#EB5127",
          600: "#C63F1B",
          700: "#9E3115",
        },
        sand: {
          50: "#FBFAF7",
          100: "#F4F1EA",
          200: "#E9E3D6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "5px",
        sm: "5px",
        md: "5px",
        lg: "5px",
        xl: "5px",
        "2xl": "5px",
        full: "9999px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(14,42,43,0.06), 0 8px 24px -8px rgba(14,42,43,0.10)",
        pop: "0 4px 14px rgba(235,81,39,0.25)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.6s ease-in-out infinite",
        fadeUp: "fadeUp 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
