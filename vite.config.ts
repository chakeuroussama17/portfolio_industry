import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    // Three.js is intentionally a large, lazy-loaded chunk — not a page-shell concern.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep the Three.js / R3F payload in its own chunk so it can be
        // lazy-loaded and never blocks first paint of the page shell.
        manualChunks: {
          three: ["three", "@react-three/fiber", "@react-three/drei"],
        },
      },
    },
  },
});
