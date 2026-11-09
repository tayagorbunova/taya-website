# Astro setup

**Goal:** turn this repo into an Astro site set up under taya-dev-standards, with the lab still working inside it and a placeholder live site.
**Out of scope:** the visual direction, fonts, real content, the domain, tests, a server adapter, and rebuilding the lab without React.

## Steps

- [x] 1. **Save the lab as it is**
  - Changes: nothing visible. The current uncommitted lab work becomes one commit on `main`.
  - Decisions: committed as is, without cleanup, so every later change shows up as its own diff. The rest of the work happens on an `astro-setup` branch and lands through a PR.
  - Check: `git status` is clean on `main`.

- [x] 2. **Astro in place, with the lab inside it**
  - Changes: the project runs on Astro 7. `/` shows a plain placeholder with your name and role. `/lab` and every exploration work as before, including the bar, Controls and Copy, on the same port, 3200.
  - Decisions: a static site, deployed to Vercel with no adapter. The real site uses Astro, plain CSS and small TypeScript scripts, with no UI framework. React stays only for the lab, which runs in the browser as one page, with its own routing inside it. The lab is built for the dev server and Vercel previews, never for production. The global stylesheet holds only the reset for now; tokens arrive with the first code that uses them. Types use Astro's strictest TypeScript preset, and the `@/` import alias stays. Node 24 is pinned for local work and Vercel.
  - Check: `pnpm dev` shows the placeholder at `/` and every exploration under `/lab`. `pnpm check` passes. A production `pnpm build` has no `/lab` and ships no JavaScript, while a preview build includes the lab.

- [x] 3. **Lint and format under the standards**
  - Changes: `pnpm lint` and `pnpm format` work across the project, and the existing code is brought in line.
  - Decisions: the shared ESLint, Stylelint and Prettier configs, pinned to `v0.1.0` (moved to `v0.2.0` and ESLint 10 on 2026-11-09), with Astro support added to each. React hooks rules apply to the lab only. Stylelint skips the lab's CSS entirely (decided 2026-11-07): its findings were accessibility and polish rules that explorations skip, and fixing them would change how explorations look. ESLint and Prettier still cover the lab. File names are kebab-case everywhere, and the rule is extended to `.astro` files. Existing lab ESLint problems are fixed, not silenced.
  - Check: `pnpm lint` passes with no warnings and the lab looks and works the same as after step 2.

- [x] 4. **A CI check on every push**
  - Changes: GitHub shows a check on every push and pull request.
  - Decisions: one GitHub Actions job runs lint, type checks and the production build. No pre-commit hooks.
  - Check: the check passes on the `astro-setup` pull request.

- [x] 5. **Docs**
  - Changes: the README explains how to run, check and deploy the project and where the lab lives. AGENTS.md uses the new check commands.
  - Decisions: `docs/todo.md` records the deferred work: tests with the first piece that moves from the lab, fonts through Astro's Fonts API, resume content as a content collection, and the domain.
  - Check: you read the docs and following the README works from a fresh clone.
