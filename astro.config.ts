import { defineConfig } from "astro/config";
import { lab } from "./src/lab/lab-integration";

export default defineConfig({
  integrations: [lab()],
  server: {
    port: 3200,
  },
  vite: {
    build: {
      // Astro builds CSS for esnext, which strips vendor prefixes. These are Vite's default targets.
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
    server: {
      strictPort: true,
    },
  },
});
