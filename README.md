# Personal site

A sandbox for finding the look of Taya's personal site. Right now it holds a lab where design directions are compared side by side. All resume content in `src/content/resume.ts` is placeholder.

Where the direction stands: [docs/direction.md](docs/direction.md).

## Running it

    pnpm install
    pnpm dev

Then open http://localhost:3200. Type-check with `pnpm typecheck`.

## The lab

The page opens on `/lab/direction`, which shows one direction at a time. The bar at the bottom switches between them: ← and → or 1–9 switch, R replays, H hides the bar. **Controls** tweaks the current direction's key values live, and **Copy** copies them as one line to paste into a chat.

The lab was copied from Scend's prototype lab. An exploration is a `definition.ts` (its versions and their controls) plus a `page.tsx`, registered in `src/lab/registry.ts`.

## Layout

- `src/lab/`: the lab itself, plus one folder per exploration.
- `src/lab/direction/`: the six directions, one folder each.
- `src/stamps/`: the perforated stamp, rubber stamp and postmark, shared by the directions.
- `src/content/`: placeholder resume content.
