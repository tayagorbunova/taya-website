import { defineConfig, fontProviders } from "astro/config";
import { lab } from "./src/lab/lab-integration";

export default defineConfig({
  integrations: [lab()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "DM Mono",
      cssVariable: "--font-dm-mono",
      fallbacks: ["ui-monospace", "monospace"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/dm-mono-400.woff2"], weight: 400, style: "normal" },
          { src: ["./src/assets/fonts/dm-mono-500.woff2"], weight: 500, style: "normal" },
        ],
      },
    },
  ],
  server: {
    port: 3200,
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
    server: {
      strictPort: true,
    },
  },
});
