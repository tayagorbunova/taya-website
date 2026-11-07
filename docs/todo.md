# To do

- **Tests:** add a test runner with the first piece that moves from the lab into the site.
- **Fonts:** load the site's fonts through Astro's Fonts API once the direction picks them.
- **Content:** when the real content arrives, move `src/lab/shared/resume.ts` out of the lab into a content collection.
- **Domain:** connect a domain to the Vercel project.
- **ESLint 10:** taya-dev-standards pins ESLint 9, which is no longer supported, and `eslint-plugin-astro` 2 and later need ESLint 10. Move the standards to ESLint 10, then this repo to the latest `eslint-plugin-astro` (it's on 1.7.0).
- **Stylelint peer range:** `stylelint-declaration-strict-value` 1.12.1, used by taya-dev-standards, declares Stylelint `<=17` as its peer, so pnpm warns about Stylelint 17.16. Fix the range in the standards.
- **Unused lab photos:** `citrus-dropper.png` and `green-apothecary.png` in `src/lab/objects/shared/photos/` aren't used by any exploration.
