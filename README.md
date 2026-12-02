# taya-website

Taya Gorbunova's personal site, built with [Astro](https://astro.build). The home page is a frosted folder holding the CV, with bookmarks to About and Resume and smaller tabs to LinkedIn and GitHub; new looks are explored in the lab first.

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

The lab runs in the dev server and on Vercel previews, never in production. It shows one exploration at a time. The bar at the bottom switches between versions: ← and → or 1–9 switch, R replays, H hides the bar. **Controls** tweaks the current version's key values live; drag its panel by the header to move it. **Copy** copies them as one line to paste into a chat.

The lab was copied from Scend's prototype lab. An exploration is a `definition.ts` (its versions and their controls) plus a `page.tsx`, registered in `src/lab/registry.ts`. The lab is a React app; the site itself uses Astro, plain CSS and small TypeScript scripts.

## Layout

- `src/pages/`: the site's pages.
- `src/layouts/site.astro`: the one layout, with the folder and the open page's sheet.
- `src/components/`: the pieces pages are built from, such as the folder and the sheet.
- `src/page-transition/`: opening, switching and closing a page with view transitions.
- `src/data/pages.ts`: the list of pages, in bookmark order.
- `src/content/`: the resume's text (`resume.yaml`) and About's summary, globe title, towns and route (`about.yaml`), checked against `src/content.config.ts`.
- `public/taya-gorbunova-resume.pdf`: the PDF behind the Resume page's download icon. After changing the resume, open the page in Chrome, print it with Destination set to Save as PDF and Headers and footers off, and save it over this file.
- `src/assets/fonts/`: self-hosted fonts, loaded through Astro's Fonts API (see `astro.config.ts`).
- `src/styles/global.css`: the reset and the design tokens.
- `src/lab/`: the lab itself, plus one folder per exploration. `lab-integration.ts` adds it to dev and preview builds.
