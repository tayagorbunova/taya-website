# Decisions

## `src/lab/lab-integration.ts`

- The lab is included in dev and in Vercel preview builds. Vercel sets `VERCEL_ENV` for every build, so `VERCEL_ENV === "preview"` tells a preview from production. Source: [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).

## `stylelint.config.js`

- Stylelint ignores `src/lab/**`. Explorations skip accessibility and polish, so the lab isn't held to the site's rules. A piece meets them when it moves into the site.

## `src/components/folder/folder.astro`

- The wide-layout media query is repeated here, in `links.astro` and in `src/layouts/site.astro`, because CSS can't share a media query. Change all three together.
- The narrow scene is 20rem wide, 1.25rem more than the folder on each side, so the LinkedIn and GitHub tabs fit next to the folder with large text too. At 320px with normal text the folder isn't scaled.
- During the motion the bookmarks are a copy on top of the cover, so the copy is cut at the folder's edge and `.tails` draws the hidden ends under the cover. Without this the folder's edge jumps by 5px when a page opens and closes. On phones the tails reach 2px past the edge, under the copy, so rounding can't open a gap.
- The white paper and the bookmark tail start their animations when `data-page` changes, not when `data-change` is set. `data-change` is set a frame earlier, so they would run ahead of the sheet.

## `src/components/folder/links.astro`

- The LinkedIn icon's `viewBox` is shifted so its letters share the name's baseline. Centred, they read as a second, crooked word.
- The tails appear when `data-page` changes, not when `data-change` is set, a frame earlier. The tabs are translucent, so until they're captured the tails would double their colour.
- On narrow layouts the tabs sit above the cover, so their touch areas can reach 14px over the folder: at 320px only 19px of each tab shows.

## `src/assets/fonts/afacad.woff2`

- Google Fonts' basic Latin subset of Afacad: one variable file with weights 400 to 700, unchanged. Other characters, such as Cyrillic or ł, fall back to Arial at 89% size, which Astro adds to match Afacad while it loads, and then to the system font. Source: [Afacad on Google Fonts](https://fonts.google.com/specimen/Afacad).

## `src/components/page-sheet.astro`

- The scroll fades have a duration of `1s`, which a scroll timeline ignores. Without one, the production build writes `animation-duration: 0s`, and both fades stay on.

## `src/page-transition/path.ts`

- The clip's far sides have a large negative inset (`OUTSET`). Chrome limits insets that add up to more than the box before it animates them, which moved the sheet's cut edge by up to 11px on phones.

## `src/page-transition/swap.ts`

- The swap replaces only the sheet. `transition:persist` moves the folder, which replays its fade-in and cancels its running transitions. Scripts inside a page's own content therefore don't run; add them to `src/layouts/site.astro`. Source: [custom swap](https://docs.astro.build/en/guides/view-transitions/#building-a-custom-swap-function).
- `data-change` is set before the view transition starts. If the bookmarks get their transition name later, Chrome leaves them out of the first and last frame.
- The swap sets `data-change` before it removes the old sheet. Removing a focused element makes the browser update styles at once, so a later `data-change` starts the folder without its transition.
- Running moves finish before the view transition starts, because the browser drops `:hover` while it captures.
- Astro adds a new `.astro-route-announcer` after each navigation and relies on the body being replaced, so the swap removes the old ones.

## `src/page-transition/page-transition.css`

- `:root` has no transition name. With one, the whole page is captured, which blocks clicks during the motion and breaks the cover's frost.

## `src/page-transition/clicks.ts`

- The second click of a double-click does nothing. The folder moves under the pointer, so that click would hit something else: closing with a double-click would open About.
- A click on the sheet is recognised by its position, because an element in a view transition gets no clicks: they land on `<main>` behind it. While the browser captures the transition, every click lands on `<html>`. Without both checks, a double-click on a bookmark closes the page it just opened.

## `package.json`

- `@typescript-eslint/parser` isn't imported anywhere, but `eslint-plugin-astro` looks for it among the project's own packages to read TypeScript in `.astro` files. Without it, lint passes in the terminal and fails in editors. Source: [eslint-plugin-astro](https://github.com/ota-meshi/eslint-plugin-astro#installation).
