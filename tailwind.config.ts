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
        brand: {
          offwhite: "#F8F8F5",
          charcoal: "#171A19",
          emerald: "#167A56",
          emeraldDark: "#0E543B",
          emeraldLight: "#1F9D70",
          sage: "#DDE9E1",
          sageLight: "#EEF4F0",
          softgrey: "#E9EBE8",
          border: "#E2E5E1",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(23, 26, 25, 0.05), 0 1px 2px -1px rgba(23, 26, 25, 0.05)",
        card: "0 4px 20px -2px rgba(23, 26, 25, 0.06), 0 2px 6px -1px rgba(23, 26, 25, 0.04)",
        cardHover: "0 12px 30px -4px rgba(23, 26, 25, 0.1), 0 4px 10px -2px rgba(23, 26, 25, 0.05)",
        modal: "0 20px 40px -10px rgba(23, 26, 25, 0.2)",
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        wide: "0.04em",
        wider: "0.08em",
      },
    },
  },
  plugins: [],
};
export default config;

