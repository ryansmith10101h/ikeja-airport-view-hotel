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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#fbf8f2",
          100: "#f5eee1",
          200: "#e8d7be",
          300: "#d4bc96",
          400: "#c5a880",
          500: "#b39164",
          600: "#96774e",
          700: "#7a5d3c",
          800: "#5e452c",
          900: "#44301e",
          950: "#2a1c10",
        },
        navy: {
          800: "#1a202c",
          900: "#12161f",
          950: "#0b0e14",
        },
        dark: {
          bg: "#0b0e14",
          card: "#12161f",
          cardHover: "#181d29",
          border: "rgba(255, 255, 255, 0.1)",
          goldBorder: "rgba(197, 168, 128, 0.3)",
          subtle: "#0e121a",
          surface: "#1a202c",
        }
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(197, 168, 128, 0.25)',
        'glow-lg': '0 0 35px -5px rgba(197, 168, 128, 0.4)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255,255,255,0.05)',
        'luxury-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255,255,255,0.08)',
      }
    },
  },
  plugins: [],
};
export default config;
