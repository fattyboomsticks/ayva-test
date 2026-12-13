/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF9F6",
        ink: "#141311",
        orange: "#C45A28",
        eucalyptus: "#1F6B4A",
        mist: "#6F6A64",
        line: "#E4E1DA",
        footer: "#161412",
        pine: "#1B1E1B",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
