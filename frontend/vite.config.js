import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for the Premium Car Dealer frontend
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
