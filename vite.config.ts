import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so built asset URLs resolve both at a domain root (Vercel)
// and under a project path such as https://fattyboomsticks.github.io/ayva-test/
export default defineConfig({
  base: "./",
  plugins: [react()],
});
