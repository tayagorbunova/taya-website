# Decisions

## `astro.config.ts`

- `inlineStylesheets` is `"always"`, so every page carries its styles in its own HTML and the preloader in `preload.ts` can skip waiting for stylesheets. With separate files, Resume opened unstyled until its stylesheet arrived: about 150ms when the server took 150ms. Source: [inlineStylesheets](https://docs.astro.build/en/reference/configuration-reference/#buildinlinestylesheets).
- `trailingSlash` is `"never"`, so `Astro.url`, the canonical links and the sitemap say `/about`. With the default, built pages report `/about/`. Astro doesn't redirect prerendered pages, so `vercel.json` sends `/about/` to `/about`. Sources: [trailingSlash](https://docs.astro.build/en/reference/configuration-reference/#trailingslash), [Vercel trailingSlash](https://vercel.com/docs/project-configuration/vercel-json#trailingslash).
- `vite.build.cssTarget` is Vite 8's default browser list. Astro builds with `target: "esnext"`, and Vite uses the build target for CSS too. Without `cssTarget`, Lightning CSS, which minifies the CSS, adds no browser prefixes. The folder's frosted cover then loses its blur in Safari before 18. In Chrome before 120, the folder's masks and the sheet's scroll fade don't apply. Vite moves its list with each major version, so update this one with it. Source: [cssTarget](https://vite.dev/config/build-options#build-csstarget).

## `stylelint.config.js`

- Font sizes, margins, paddings and gaps take plain values, an exception to the shared rule. The site has no spacing scale, and only one step of its type scale is shared, so the rule only produced one-off variables. Colours still need a variable.

## `src/layouts/site.astro`

- The wide layout's scale divides one length by another, as in `100vw / 1440px`, which needs Chrome 140, Firefox 158 or Safari 26. Older browsers drop the declaration and keep the 1440 sizes. Source: [caniuse](https://caniuse.com/mdn-css_types_calc_typed_division_produces_unitless_number).

## `src/components/folder/folder.astro`

- The narrow scene is 20rem wide, 1.25rem more than the folder on each side, so the LinkedIn and GitHub tabs fit beside the folder with large text too. At 320px with normal text the folder isn't scaled.
- The folder fades in under a page-coloured veil (`.scene::after`), not with its own `opacity`. An `opacity` animation limits what `backdrop-filter` blurs inside it: the folder's edge was crisp while it faded in and then turned soft in Safari's engine, and stayed crisp for good in desktop Chrome. Source: [backdrop root](https://drafts.csswg.org/filter-effects-2/#BackdropRoot).
- In Firefox the cover opens flat, by 15° instead of 22°. Firefox blurs what's behind a cover turned in 3D as if it were turned too, so the photo and the note slid with the cover. The flat turn is a `scaleX` by the cosine of the angle, so the folder keeps its `perspective` and the flap stays turned in 3D. `@supports (-moz-appearance: none)` picks out Firefox, because no feature check can find a drawing bug.
- The white paper starts its animation when `data-page` changes, not when `data-change` is set. `data-change` is set a frame earlier, so the paper would run ahead of the sheet.

## `src/components/folder/bookmarks.astro`

- While a page opens or closes, the bookmarks are a copy on top of the cover, cut at the folder's edge, and `.tails` draws their hidden ends under the cover. Without this the folder's edge jumps by 5px on phones. There the tails reach 2px past the edge, under the copy, so rounding can't open a gap; a longer reach covers the bookmarks' labels for a frame in Safari's engine.
- On wide layouts the bookmarks are cut by their own `clip-path` while they ride, not by their view transition group's. Firefox draws nothing of a group whose `clip-path` lies wholly outside the group's box, and there the visible part is all past the box's right edge. Phones keep the cut on the group, because on the element Chrome draws its edge 1px soft during the motion.
- The first tail's tuck starts when `data-page` changes, like the white paper in `folder.astro`, so it doesn't run ahead of the sheet.

## `src/components/folder/links.astro`

- The tails appear when `data-page` changes, not when `data-change` is set a frame earlier. The tabs are translucent, so until they're captured the tails would double their colour.
- While the tabs ride, they're cut at the folder's edge by their own `clip-path`, for the same Firefox reason as the bookmarks in `bookmarks.astro`. The cut starts with the tails.
- On narrow layouts the tabs sit above the cover (`z-index` 6 over 5 in `folder.astro`), so their touch areas can reach 14px over the folder: at 320px only 19px of each tab shows.

## `src/assets/fonts/afacad.woff2`

- Google Fonts' basic Latin subset of Afacad: one variable file with weights 400 to 700, unchanged. Source: [Afacad on Google Fonts](https://fonts.google.com/specimen/Afacad).

## `src/components/globe/world.ts`

- The coastlines are [Natural Earth's 50m land](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) (public domain), simplified to about 1.1 degrees, without rings smaller than 9 square degrees and without borders.

## `src/components/globe/land.ts`

- Points behind the globe are pushed out to its rim, so a coastline stays one closed shape. Hidden parts follow the rim in small steps: a straight line between two of them cuts across the globe when a coastline passes exactly behind it.
- A coastline that goes round the point exactly behind the globe turns land and sea inside out. The landmark nearest the viewer, far from any coast, tells whether that happened, and the rim is then added as one more shape, which turns it back.

## `src/components/globe/tour.ts`

- The tour stops after two rounds. Touring kept a phone's main thread, slowed down 4 times, about 20% busy; paused, 1%.

## `src/components/globe/start.ts`

- The globe starts when the latest view transition has finished, which `swap.ts` announces; an interrupted one would start it inside the next. Started during the transition, it delayed the motion after a click. Until then the page shows the still picture from the build.

## `src/components/globe/globe.astro`

- Print shows the still picture instead of the canvas. Printed from Chrome, the canvas was blank in 7 of 10 prints.

## `src/components/globe/title.astro`

- The title's `px` sizes are units of the SVG, which grows and shrinks with the globe. On a full-size globe 14 of them are 0.875rem, and they follow the reader's text size because the globe does. Smaller globes get larger values, so the text stays around 12px or more.
- The arc is given to `textPath` twice. Firefox leaves out text that follows a path through `href` from the picture of a leaving page, so it uses the SVG 2 `path` attribute. Chrome and Safari don't support `path` and follow `href`. Source: [textPath path](https://svgwg.org/svg2-draft/text.html#TextPathElementPathAttribute).

## `src/components/globe/press.ts`

- Dragging follows the pointer's position instead of `movementX`, which stays 0 in Playwright's WebKit.
- A touch that moves more up or down than sideways is left to the page, so the page scrolls past the globe. Once it moves more sideways, `touchmove` is cancelled until the finger lifts, because with `touch-action: pan-y` alone Safari on iPhone started scrolling when a sideways drag turned upward. Only one-finger touches are cancelled, so a pinch over the globe still zooms the page.

## `src/components/globe/globe.ts`

- Hovering picks the nearest dot only when the pointer itself moved and the globe isn't turning. Otherwise a dot sliding under a still pointer would replace the town that was just clicked.
- Clicks and taps go to the nearest dot within 22px, because Batumi and Tbilisi are about 8px apart and can't both be full-size targets.
- Pixel density is compared in every frame, because a `resolution` media query didn't fire in Chromium's device emulation.

## `src/components/page-sheet.astro`

- The scroll fades have a duration of `1s`, which a scroll timeline ignores. Without one, the production build writes `animation-duration: 0s`, and both fades stay on.
- The fades are 64px, or 12% of the window's height in windows under 533px tall. At 400% zoom a 1280×800 window is 200px tall, and two 64px fades covered all but one line of the 126px text box.
- On phones the sheet's corner is cut with a `mask`, which also cuts its `box-shadow`, so the shadow comes from `.shadow`, a layer behind the sheet. A shadow `filter` on `.page`, the element the view transition captures, made the sheet vanish halfway through closing.
- The shadow is a picture, `sheet-shadow.svg`, stretched around the sheet with `border-image`, not a `drop-shadow` filter. During a move Chrome draws the new page live, so a filter runs again on every frame: on a 120 Hz Android phone the filter dropped 50–55% of frames when opening and switching pages, and the picture 20–34%. A plain `box-shadow` was as fast, but it can't follow the cut corner.
- The close and wide shadows fade in around the corners further than the corner slices reach, so the stretched edge slices carry a little of that fade: just below the fold the right edge is slightly lighter for about 70px. Corner slices deep enough to hold the whole fade would reach about 160px into the sheet and get squeezed on 320px-wide phones.
- The SVG draws a 180-unit sheet in a 420-unit box, 120 units from each edge, enough for the wide shadow's spread and offset. The corner is cut by 48 units like `--fold-size`. It's 1260px wide, three times its units, because Chrome drew it blurred and jagged at its unit size on a phone's screen. So `border-image-slice: 504` is 168 units: 120 of margin and 48 of fold. `--shadow-reach` is the 120-unit margin in rem, so the shadow grows with larger text, as the fold does. Change the SVG's margin and cut together with `--shadow-reach` and `--fold-size`.
- On wide layouts "Back to the folder" is hidden until it has keyboard focus, because a click outside the sheet or Esc closes it. Both need JavaScript, so the rule undoes the hiding under `(scripting: none)` instead of hiding only under `(scripting: enabled)`. Browsers without the `scripting` feature, such as Safari before 17, skip both, and the second would show the label to everyone there. Source: [scripting](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/scripting).

## `src/page-transition/path.ts`

- The sheet, the bookmarks and the links ride with the folder on the same `--path-ride`, with the folder's own duration and curve. Another layer that moves with the folder belongs in `RIDERS`, with a `--path-` rule in `page-transition.css`.
- The bookmarks' and links' places are pinned instead of left to the browser. WebKit moves the folder on the graphics side, but updates a captured element's place and animates `clip-path` on the main thread. On an iPhone the bookmarks trailed the folder and the sheet slid over its front. Safari's engine on a Mac shows the same bug, up to 94px.
- A pin is the place the browser itself gave the layer, read when the transition is ready, just before the first frame. It includes whole-pixel rounding, the zoom and a phone's address bar; places worked out from `getBoundingClientRect` were half a pixel off. Source: [snapshot containing block](https://drafts.csswg.org/css-view-transitions-1/#the-snapshot-containing-block).

## `src/page-transition/preload.ts`

- All pages are downloaded when the site opens and kept in memory. Without this, every tap on a phone waits for a download before the folder moves: about 200ms when the server takes 150ms. Astro's own prefetching doesn't help, even with `defaultStrategy: "load"`: the same wait was measured in Chrome and in Safari's engine, with the `max-age=0` that Vercel sends for pages.
- Astro's loader waits for a new page's stylesheets, and this one doesn't. It relies on every page carrying its styles in its own HTML, which `inlineStylesheets` in `astro.config.ts` does.
- Preloading is off in `pnpm dev`, where the preloaded page would bring back the styles from before an edit.

## `src/page-transition/swap.ts`

- The swap replaces only the sheet. `transition:persist` moves the folder, which replays its fade-in and cancels its running transitions. Scripts inside a page's own content therefore don't run; add them to `src/layouts/site.astro`. Source: [custom swap](https://docs.astro.build/en/guides/view-transitions/#building-a-custom-swap-function).
- `data-change` is set before the view transition starts. If the bookmarks get their transition name later, Chrome leaves them out of the first and last frame.
- `data-change` is set before the old sheet is removed. Removing a focused element makes the browser update styles at once, so a later `data-change` starts the folder without its transition.
- Running moves finish before the view transition starts, because the browser drops `:hover` while it captures.
- Astro adds a new `.astro-route-announcer` after each navigation and relies on the body being replaced, so the swap removes the old ones. The class isn't documented, and no swap function handles it. If Astro renames it, the old announcers pile up at the end of the page. A screen reader reading the whole page then reads out every old title.
- Opening a sheet, or visiting it directly, puts focus on its text. Space, Page Down and the arrow keys scroll the focused element's scroll box, and only the sheet's text scrolls on this site. With focus left on the bookmark or the body, the keys did nothing.
- The sheet's text shows its focus ring only when the element that started the change showed one. Safari's engine rings an element focused by script after a click, because a clicked link doesn't take focus there. The `focusVisible` option of `focus()` needs Chrome 145, Firefox 104 or Safari 18.4; older browsers choose for themselves. Source: [focus()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus).

## `src/page-transition/page-transition.css`

- `:root` has no transition name. With one, the whole page is captured, which blocks clicks during the motion and breaks the cover's frost.

## `src/page-transition/clicks.ts`

- The second click of a double-click does nothing. The folder moves under the pointer, so that click would hit something else: closing with a double-click would open About.
- A click on the sheet is recognised by its position, because an element in a view transition gets no clicks: they land on `<main>` behind it. While the browser captures the transition, every click lands on `<html>`. Without both checks, a double-click on a bookmark closes the page it just opened.

## `package.json`

- `@typescript-eslint/parser` isn't imported anywhere, but `eslint-plugin-astro` looks for it among the project's own packages to read TypeScript in `.astro` files. Without it, lint passes in the terminal and fails in editors. Source: [eslint-plugin-astro](https://github.com/ota-meshi/eslint-plugin-astro#installation).

## `scripts/resume-pdf.ts`

- Chrome's print to PDF always writes its own browser string as the creator and has no author, so pdf-lib relabels the printed file. pdf-lib's last release, 1.17.1, is from 2021; it only edits the labels here.

## `src/components/resume/burj-al-arab.astro`

- A redraw of a Flaticon icon (`fi_15687390`). The owner has a licence for it, so the site shows no credit.

## `src/data/profiles.ts`

- LinkedIn's `viewBox` is shifted so the icon's letters share the name's baseline. Centred, they read as a second, crooked word.

## `src/data/technology-logos.ts`

- Thirteen logos: eleven are Simple Icons 16.39.0 (CC0). AngularJS is Devicon (MIT); its notice is served at `/licenses/devicon.txt`. React Aria is Adobe's own mark from react-aria.adobe.com.

## `src/styles/global.css`

- Reading text sizes come from a scale of ×1.125 steps from 16 px, rounded to whole pixels: 14, 16, 18, 20, 23, 26, 29 and 32 px. `--text-small` is the one step that several components share; the others are plain sizes in their components. Text drawn on the folder, its tabs and links, the sheet's bookmark title, the CV, the boarding pass and the globe title follows its drawing instead.

## `src/styles/print.css`

- Print uses fixed-weight copies of Afacad (400, 500 and 600), made from `afacad.woff2` with fontTools. Chrome turns a variable font into Type 3 shapes in a PDF, and macOS then reads the text as broken words.

## `src/components/resume/*.astro`

- In print, grids with gaps become blocks with margins, because Chrome dropped a grid's gap after an item that broke across pages.
- The space between inline elements is written as `{" "}` or inside the text, because the build removes whitespace between tags.

## `public/link-preview.png`

- The link preview for every page, 1200 × 630, the size LinkedIn, Telegram and Slack show without cropping. It's a PNG because LinkedIn and Telegram don't show SVG previews. Source: [Open Graph protocol](https://ogp.me/).

## `eslint.config.js`

- The kebab-case file-name rule is off for `src/pages/404.astro`, because Astro builds the not-found page only from that name. A disable comment can't help: the rule reports at line 1, before the frontmatter where a comment could go. Source: [Astro custom 404 page](https://docs.astro.build/en/basics/astro-pages/#custom-404-error-page).

## `src/analytics.ts`

- Analytics uses the package's generic `inject()`, not its Astro component (`@vercel/analytics/astro`). The component renders a `<vercel-analytics>` element meant for `<head>`, but the HTML parser moves unknown elements into `<body>`. `swap.ts` never replaces the body, so the component counted only the first page load. The injected script counts each `pushState` and `popstate`, so every page switch, back and forward is one view. Source: [Vercel Web Analytics package](https://vercel.com/docs/analytics/package).
- The script tag that `inject()` adds to `<head>` is removed on the first page switch, because the new page's head doesn't have it. The script has already run by then, so tracking continues.
- `PUBLIC_VERCEL_OBSERVABILITY_BASEPATH` and `PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG` are set by Vercel, not this repo. They're passed to `inject()` the same way the package's Astro component passes them (`dist/astro/index.astro` in `@vercel/analytics` 2.0.1).
