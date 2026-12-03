# Decisions

## `src/lab/lab-integration.ts`

- The lab is included in dev and in Vercel preview builds. Vercel sets `VERCEL_ENV` for every build, so `VERCEL_ENV === "preview"` tells a preview from production. Source: [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).

## `astro.config.ts`

- `inlineStylesheets` is `"always"`, so a preloaded page includes its styles. With separate files, Resume opened unstyled until its stylesheet arrived, for about 150ms when the server took 150ms. Source: [inlineStylesheets](https://docs.astro.build/en/reference/configuration-reference/#buildinlinestylesheets).
- Rejected: one shared stylesheet through Vite's `cssCodeSplit: false`. It puts the lab's styles on every page of Vercel preview builds.
- `trailingSlash` is `"never"`, so `Astro.url`, the canonical links and the sitemap say `/about`, like the folder's links. With the default, built pages report `/about/`. Astro doesn't redirect prerendered pages itself, so `vercel.json` sends `/about/` to `/about`. Sources: [trailingSlash](https://docs.astro.build/en/reference/configuration-reference/#trailingslash), [Vercel trailingSlash](https://vercel.com/docs/project-configuration/vercel-json#trailingslash).

## `stylelint.config.js`

- Stylelint ignores `src/lab/**`. Explorations skip accessibility and polish, so the lab isn't held to the site's rules. A piece meets them when it moves into the site.

## `src/components/folder/folder.astro`

- The wide-layout media query is repeated here, in `links.astro`, `src/layouts/site.astro`, `src/components/page-sheet.astro` and `src/components/resume/nameplate.astro`, because CSS can't share a media query. Change all five together.
- The narrow scene is 20rem wide, 1.25rem more than the folder on each side, so the LinkedIn and GitHub tabs fit next to the folder with large text too. At 320px with normal text the folder isn't scaled.
- During the motion the bookmarks are a copy on top of the cover, so the copy is cut at the folder's edge and `.tails` draws the hidden ends under the cover. Without this the folder's edge jumps by 5px on phones when a page opens and closes. There the tails reach 2px past the edge, under the copy, so rounding can't open a gap. A longer reach covers the bookmarks' labels for a frame in Safari's engine.
- On wide layouts the bookmarks are cut by their own `clip-path` while they ride, not by their view transition group's. Firefox (159 and 161) draws nothing of a group whose `clip-path` lies wholly outside the group's box, and there the visible part is all past the box's right edge. Phones keep the cut on the group: cut on the element, its edge is drawn 1px soft during the motion in Chrome.
- The folder fades in under a page-coloured veil (`.scene::after`), not with its own `opacity`. An element with an `opacity` animation limits what `backdrop-filter` blurs inside it. The folder's edge was crisp while it faded in and then turned soft in Safari's engine, and stayed crisp for good in desktop Chrome. Source: [backdrop root](https://drafts.csswg.org/filter-effects-2/#BackdropRoot).
- In Firefox the cover opens flat, by 15° instead of 22°, which the owner chose (2026-12-03). Firefox (159 and 161) blurs what's behind a cover turned in 3D as if it were turned too. So the photo and the note slid with the cover. A flat turn blurs them in place. It's a `scaleX` by the cosine of the angle, not a `rotateY`, so the folder keeps its `perspective` and the flap stays turned in 3D. `@supports (-moz-appearance: none)` picks out Firefox, because the bug is in Firefox's drawing and no feature check can find it.
- The white paper and the bookmark tail start their animations when `data-page` changes, not when `data-change` is set. `data-change` is set a frame earlier, so they would run ahead of the sheet.

## `src/components/folder/handwriting-first.svg`, `handwriting-second.svg`, `handwriting-third.svg`

- The owner's handwriting, traced from a phone photo of black marker on watercolour paper (2026-12-02). With ImageMagick, each line was cropped, divided by a 25px blur of itself to even out the light, blurred by 1.2px and cut at 70% to drop the paper's texture. Then `potrace -s -t 20 -a 1 -O 0.4` traced it, and the shapes were split into the three lines by position. The paths use `currentColor`, so the note's ink colour sets them. Sources: [potrace](https://potrace.sourceforge.net/potrace.1.html), [ImageMagick](https://imagemagick.org/script/command-line-options.php).

## `src/components/folder/links.astro`

- The LinkedIn icon's `viewBox` is shifted so its letters share the name's baseline. Centred, they read as a second, crooked word.
- The tails appear when `data-page` changes, not when `data-change` is set, a frame earlier. The tabs are translucent, so until they're captured the tails would double their colour.
- While the tabs ride, they're cut at the folder's edge by their own `clip-path`, for the same Firefox reason as the bookmarks in `folder.astro`. The cut starts with the tails, when `data-page` changes.
- On narrow layouts the tabs sit above the cover, so their touch areas can reach 14px over the folder: at 320px only 19px of each tab shows.

## `src/assets/fonts/afacad.woff2`

- Google Fonts' basic Latin subset of Afacad: one variable file with weights 400 to 700, unchanged. Other characters, such as Cyrillic or ł, fall back to Arial at 89% size, which Astro adds to match Afacad while it loads, and then to the system font. Source: [Afacad on Google Fonts](https://fonts.google.com/specimen/Afacad).

## `src/components/globe/world.ts`

- The coastlines are [Natural Earth's 50m land](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) (public domain), simplified to about 1.1 degrees, without rings smaller than 9 square degrees and without borders. The owner chose this simple look.

## `src/components/globe/land.ts`

- The land is drawn as shapes in every frame: about 0.5ms, measured in Node on a Mac. The prototype looked every pixel up in a drawn map of the world instead, which took 68ms to prepare (366ms slowed down 6 times) and had softer edges.
- Points behind the globe are pushed out to its rim, so a coastline stays one closed shape. Hidden parts follow the rim in small steps; a straight line between two of them cuts across the globe when a coastline passes exactly behind it.
- A coastline that goes round the point exactly behind the globe turns land and sea inside out. The landmark nearest the viewer, far from any coast, tells whether that happened, and the rim is then added as one more shape, which turns it back.

## `src/components/globe/tour.ts`

- Vladivostok is on the route twice, and each visit has its own text. Choosing a town keeps the current stop when it's that town, and otherwise takes its next visit, so the loop doesn't jump back to the first one. Hovering over a town shows the text of the visit a click would go to.

## `src/components/globe/start.ts`

- The globe starts when the latest view transition has finished, which `swap.ts` announces. An interrupted one would start it inside the next transition. Started during the opening, the prototype delayed the motion from 17ms to 94ms after the click (75ms to 454ms slowed down 6 times). Until then the page shows the still picture from the build.

## `src/components/globe/globe.astro`

- Print shows the still picture instead of the canvas. Printed from headless Chromium and Chrome, the canvas was often blank: 7 of 10 prints had no land (2026-12-02).

## `src/components/globe/title.astro`

- The title's `px` sizes are units of the SVG, which grows and shrinks with the globe. On a full-size globe 14 of them are 0.875rem, and they follow the reader's text size because the globe does. Smaller globes get larger values, so the text stays around 12px or more.
- The arc is given to `textPath` twice. Firefox (159 and 161) leaves out text that follows a path through `href` from the picture of a page that's leaving, so it uses the SVG 2 `path` attribute. Chrome and Safari don't support `path` and follow `href`. Source: [textPath path](https://svgwg.org/svg2-draft/text.html#TextPathElementPathAttribute).

## `src/components/globe/press.ts`

- Presses are tracked on the whole globe, dots included, and a press only becomes a drag after it has moved 4px. Tracked on the canvas alone, a press on a dot couldn't drag, and a drag kept later clicks on dots from working.
- A tap picks the town nearest to where the press started, not where it ended.
- Dragging follows the pointer's position instead of `movementX`, which stays 0 in Playwright's WebKit.

## `src/components/globe/globe.ts`

- Hovering picks the nearest dot only when the pointer itself moved and the globe isn't turning. A dot that slides under a still pointer would otherwise replace the town that was just clicked.
- Clicks and taps go to the nearest dot within 22px, because Batumi and Tbilisi are about 8px apart and can't both be full-size targets.
- A turn of the loop always finishes, even under the pointer: frozen halfway, the label already showed the next town.
- Pixel density is compared in every frame. A `resolution` media query didn't fire in Chromium's device emulation.

## `src/components/page-sheet.astro`

- The scroll fades have a duration of `1s`, which a scroll timeline ignores. Without one, the production build writes `animation-duration: 0s`, and both fades stay on.
- On phones the sheet's corner is cut with a `mask`, which also cuts its `box-shadow`, so the shadow comes from `.shadow`, a layer behind the sheet cut to the same shape. A shadow `filter` on `.page`, the element the view transition captures, made the sheet vanish halfway through closing (seen at 10 times slower in the lab, 2026-12-02).
- Print uses the phone layout, because an A4 page is narrower than the wide layout's breakpoint. The print rules switch off the fold, the mask and the shadow layer.

## `src/page-transition/path.ts`

- The sheet, the bookmarks and the links ride with the folder: each gets the same `--path-ride` on the folder's own duration and curve. The sheet's cut edge is a fixed clip that rides along, and the sheet's slide subtracts the ride. Another layer that moves with the folder belongs in `RIDERS`, with a `--path-` rule in `page-transition.css`.
- The bookmarks' and links' places are pinned instead of left to the browser. WebKit moves the folder on the graphics side, but updates a captured element's place and animates `clip-path` on the main thread. On the owner's iPhone the bookmarks trailed the folder and the sheet slid over its front. The Mac's Safari engine (macOS 26.5.1) shows the same bug, up to 94px.
- Rejected: animating the folder's `inset`. It kept everything together too, but took about 70% more processor time in Safari's engine and paused whenever the page was busy.
- Rejected: animating the folder's `translate` through a registered custom property. WebKit stopped drawing the parts of the folder that end up off screen.
- A pin is the place the browser itself gave the layer, read when the transition is ready, just before the first frame. It includes whole-pixel rounding, the zoom and a phone's address bar. Places worked out from `getBoundingClientRect` miss them, and were half a pixel off. Source: [snapshot containing block](https://drafts.csswg.org/css-view-transitions-1/#the-snapshot-containing-block).

## `src/page-transition/preload.ts`

- All pages are downloaded when the site opens and kept in memory. Without this, every tap on a phone waits for a download before the folder moves: about 200ms when the server takes 150ms. Astro's own prefetching doesn't help, even with `defaultStrategy: "load"`: the same wait was measured in Chrome and in Safari's engine, with the `max-age=0` that Vercel sends for pages.
- A page that isn't ready yet, or failed, goes through Astro's own loader, which also handles the errors. A stalled download must not block its page.
- Astro's loader waits for a new page's stylesheets, and this one doesn't. It relies on every page carrying its styles in its own HTML, which `inlineStylesheets` in `astro.config.ts` does.
- Preloading is off in `pnpm dev`. There, the preloaded page would bring back the styles from before an edit.
- A visitor who keeps the site open sees a new version of a preloaded page only after a reload.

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
- Taps during a move do nothing, which the owner chose after trying it on an iPhone (2026-12-03). A move lasts under half a second, and the bookmarks get no clicks while they're in a view transition.
- A click on the sheet is recognised by its position, because an element in a view transition gets no clicks: they land on `<main>` behind it. While the browser captures the transition, every click lands on `<html>`. Without both checks, a double-click on a bookmark closes the page it just opened.

## `package.json`

- `@typescript-eslint/parser` isn't imported anywhere, but `eslint-plugin-astro` looks for it among the project's own packages to read TypeScript in `.astro` files. Without it, lint passes in the terminal and fails in editors. Source: [eslint-plugin-astro](https://github.com/ota-meshi/eslint-plugin-astro#installation).

## `src/components/resume/burj-al-arab.astro`

- A redraw of a Flaticon icon (`fi_15687390`). The owner has a licence for it, so the site shows no credit (2026-12-01).

## `src/data/technology-logos.ts`

- Thirteen logos: eleven are Simple Icons 16.39.0 (CC0). AngularJS is Devicon (MIT); its notice is served at `/licenses/devicon.txt`. React Aria is Adobe's own mark from react-aria.adobe.com.
- Thin logos (`lines`, and the letters in a `cutout`) get an extra stroke of 0.9 units, 0.6px at the tags' size. Without it React and MobX are hard to see.

## `src/styles/print.css`

- Print uses fixed-weight copies of Afacad (400, 500 and 600), made from `afacad.woff2` with fontTools. Chrome turns a variable font into Type 3 shapes in a PDF, and macOS then reads the text as broken words, such as "gorbunov a t isi a".

## `src/components/resume/*.astro`

- In print, grids with gaps become blocks with margins. Chrome dropped a grid's gap after an item that broke across pages.
- The space between inline elements is written as `{" "}` or inside the text, because the build removes whitespace between tags.

## `src/components/resume/nameplate.astro`

- The contact icons by the name show only in the phone layout, where the sheet's fold takes the top bar's corner. Print hides them and keeps the 1.625rem name, because print uses the phone layout too.

## `public/link-preview.png`

- The link preview for every page, 1200 × 630, the size LinkedIn, Telegram and Slack show without cropping. It's a PNG because LinkedIn and Telegram don't show SVG previews. It was captured from the lab's Band exploration (2026-12-02), which showed the home page's paper band alone over the cover's frost, zoomed 370% on the olive background, with the favicon before the name. Chrome captured it headless at device scale 1: `--headless=new --window-size=1200,630 --force-device-scale-factor=1 --virtual-time-budget=8000 --screenshot`. Source: [Open Graph protocol](https://ogp.me/).

## `eslint.config.js`

- The kebab-case file-name rule is off for `src/pages/404.astro`, because Astro builds the not-found page only from that name. A disable comment can't help: the rule reports at line 1, before the frontmatter where a comment could go. Source: [Astro custom 404 page](https://docs.astro.build/en/basics/astro-pages/#custom-404-error-page).

## `src/page-transition/swap.ts`

- Leaving a sheet while reading it puts focus on that sheet's bookmark. The 404 sheet has no bookmark, so leaving it puts focus on the folder's first bookmark, the folder's first stop in the tab order.
