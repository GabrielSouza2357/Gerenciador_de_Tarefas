import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 7152,
    proxy: {
      "/api": "http://localhost:4005",
    },
  },
});