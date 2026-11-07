import react from "@astrojs/react";
import type { AstroIntegration } from "astro";
import { LAB_ROUTE } from "./routes";

// Vercel sets VERCEL_ENV for every build: https://vercel.com/docs/environment-variables/system-environment-variables
function includesLab(command: string) {
  return command === "dev" || process.env["VERCEL_ENV"] === "preview";
}

export function lab(): AstroIntegration {
  return {
    name: "lab",
    hooks: {
      "astro:config:setup": ({ command, injectRoute, updateConfig }) => {
        if (!includesLab(command)) {
          return;
        }

        updateConfig({ integrations: [react()] });
        injectRoute({ pattern: `${LAB_ROUTE}/[...path]`, entrypoint: "./src/lab/lab-page.astro" });
      },
    },
  };
}
