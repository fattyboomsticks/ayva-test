/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F4F1",
        canvas: "#FAF9F6",
        ink: "#141311",
        orange: "#C45A28",
        eucalyptus: "#1F4D38",
        mist: "#6F6A64",
        line: "#E4E0D8",
        footer: "#161412",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        display: ["Syne", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
