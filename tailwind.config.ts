import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#F97316", // Updated to match new design
        "background-light": "#FFF9F0",
        "background-brand": "#FFF9F0", // Alias for new design
        "background-dark": "#23170f",
        "neutral-dark": "#1F2937",
        "text-contrast": "#1F2937", // Alias for new design
        "neutral-muted": "#6B7280",
      },
      fontFamily: {
        "display": ["var(--font-inter)", "sans-serif"],
        "sans": ["var(--font-inter)", "sans-serif"], // Ensure sans matches display
      },
      spacing: {
        "xxl": "48px",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
};
export default config;
