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
          // Official SHREORA Dreamy Lavender + Blush Pink Palette
          canvas: "#FFF8FC",
          white: "#FFFFFF",
          lavender: "#EADFFD",
          blush: "#F6DCE9",
          purple: "#8B70C9",
          purpleHover: "#7659B5",
          softLavender: "#C9B6EE",
          plum: "#30283A",
          muted: "#716B7B",
          border: "#EEE7F3",
          surface: "#FAF3FB",

          // Semantic aliases mapped seamlessly to the new palette
          offwhite: "#FFF8FC",
          charcoal: "#30283A",
          emerald: "#8B70C9",
          emeraldDark: "#7659B5",
          emeraldLight: "#C9B6EE",
          sage: "#EADFFD",
          sageLight: "#F6DCE9",
          softgrey: "#F5EEF9",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "DM Sans", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Poppins", "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px -2px rgba(48, 40, 58, 0.05), 0 1px 3px -1px rgba(139, 112, 201, 0.06)",
        card: "0 8px 28px -6px rgba(48, 40, 58, 0.07), 0 2px 8px -2px rgba(139, 112, 201, 0.08)",
        cardHover: "0 18px 38px -8px rgba(139, 112, 201, 0.18), 0 6px 14px -4px rgba(48, 40, 58, 0.07)",
        modal: "0 24px 48px -12px rgba(48, 40, 58, 0.22)",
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
