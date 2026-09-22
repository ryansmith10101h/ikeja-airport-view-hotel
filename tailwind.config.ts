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
          200: "#ebdcbe",
          300: "#dec395",
          400: "#cfa56a",
          500: "#b8863b", // Warm Champagne Gold
          600: "#a06f30",
          700: "#835528",
          800: "#6d4525",
          900: "#5a3a22",
          950: "#321d10",
        },
        navy: {
          800: "#131b2e",
          900: "#0b1120",
          950: "#060913",
        },
        forest: {
          800: "#112e23",
          900: "#0b1e17",
          950: "#05110d",
        }
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(184, 134, 59, 0.25)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0,0,0,0.03)',
        'luxury-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255,255,255,0.05)',
      }
    },
  },
  plugins: [],
};
export default config;
