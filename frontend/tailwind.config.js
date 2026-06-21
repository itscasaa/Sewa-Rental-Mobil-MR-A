/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Premium light luxury palette
        midnight: "#FFFFFF",      // primary background - white
        charcoal: "#F7F4EF",      // secondary surface - soft cream
        graphite: "#FFFFFF",      // card surface - white
        steel: "#E7E2D8",         // border / divider - warm light gray
        gold: {
          DEFAULT: "#C99700",     // primary accent - warm gold
          light: "#D4A017",
          dark: "#9C7F3A",
        },
        platinum: "#5F5F5F",      // secondary text - medium gray
        ivory: "#111111",         // primary dark text - charcoal black
        electric: "#3B82F6",      // secondary accent
        whatsapp: "#25D366",      // WhatsApp green
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(201,166,86,0.15), transparent 60%)",
        "hero-gradient":
          "linear-gradient(180deg, rgba(10,10,12,0.2) 0%, rgba(10,10,12,0.85) 75%, #0A0A0C 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.45)",
        "gold-glow": "0 0 40px rgba(201, 166, 86, 0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
