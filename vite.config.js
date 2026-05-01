import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// The standalone mockup lives at /index.html (so the GitHub Pages root URL works for the client).
// The Vite/React entry lives at /dev.html — `npm run dev` opens it automatically.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || "/",
  server: { open: "/dev.html" },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        dev: resolve(__dirname, "dev.html"),
      },
    },
  },
});
