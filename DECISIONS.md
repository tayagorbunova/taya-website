# Decisions

## `src/lab/lab-integration.ts`

- The lab is included in dev and in Vercel preview builds. Vercel sets `VERCEL_ENV` for every build, so `VERCEL_ENV === "preview"` tells a preview from production. Source: [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).

## `stylelint.config.js`

- Stylelint ignores `src/lab/**`. Explorations skip accessibility and polish, so the lab isn't held to the site's rules. A piece meets them when it moves into the site.
