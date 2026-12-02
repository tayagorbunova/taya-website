import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import { lab } from "./src/lab/lab-integration";

export default defineConfig({
  site: "https://taya.works",
  trailingSlash: "never",
  integrations: [sitemap(), lab()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Afacad",
      cssVariable: "--font-text",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/afacad.woff2"], weight: "400 700", style: "normal" },
        ],
      },
    },
  ],
  build: {
    inlineStylesheets: "always",
  },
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
