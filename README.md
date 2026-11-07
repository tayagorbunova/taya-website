# taya-website

Taya Gorbunova's personal site, built with [Astro](https://astro.build). The live site is a placeholder while the visual direction is explored in the lab. All resume content, in `src/lab/shared/resume.ts`, is placeholder.

Where the direction stands: [docs/direction.md](docs/direction.md).

## Running it

Needs Node 24 (see `.nvmrc`) and pnpm.

    pnpm install
    pnpm dev

Then open http://localhost:3200 for the site and http://localhost:3200/lab for the lab.

## Checks

- `pnpm lint`: ESLint, Stylelint and Prettier, using the shared configs from [taya-dev-standards](https://github.com/tayagorbunova/taya-dev-standards).
- `pnpm format`: formats every file with Prettier.
- `pnpm check`: type-checks `.astro` and TypeScript files.
- `pnpm build`: builds the production site into `dist/`.

GitHub Actions runs lint, the type check and the build on every push and pull request.

## Deploying

Vercel builds every push. Production gets the static site only. Preview deployments also include the lab at `/lab`. To build a preview locally, run `VERCEL_ENV=preview pnpm build`.

## The lab

The lab runs in the dev server and on Vercel previews, never in production. It shows one exploration at a time. The bar at the bottom switches between versions: ← and → or 1–9 switch, R replays, H hides the bar. **Controls** tweaks the current version's key values live, and **Copy** copies them as one line to paste into a chat.

The lab was copied from Scend's prototype lab. An exploration is a `definition.ts` (its versions and their controls) plus a `page.tsx`, registered in `src/lab/registry.ts`. The lab is a React app; the site itself uses Astro, plain CSS and small TypeScript scripts.

## Layout

- `src/pages/`: the site's pages.
- `src/styles/global.css`: the reset, and later the design tokens.
- `src/lab/`: the lab itself, plus one folder per exploration. `lab-integration.ts` adds it to dev and preview builds.
