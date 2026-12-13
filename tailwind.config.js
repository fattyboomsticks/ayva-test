/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        linen: "#F5EFE4",
        paper: "#EFE7D8",
        sand: "#E7DCC8",
        ink: "#1E1B18",
        moss: "#4A5D4E",
        ochre: "#C45A28",
        clay: "#7A3418",
        terracotta: "#8E4630",
        stone: "#6B6258",
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Fraunces", "Iowan Old Style", "Palatino Linotype", "Palatino", "serif"],
        sans: ['"Outfit Variable"', "Outfit", "Avenir Next", "Segoe UI", "sans-serif"],
        display: ["Anton", "Impact", "Haettenschweiler", "sans-serif"],
      },
      boxShadow: {
        plate: "0 24px 60px rgba(48, 32, 18, 0.14)",
      },
    },
  },
  plugins: [],
};
