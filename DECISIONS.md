# Decisions

## `src/lab/lab-integration.ts`

- The lab is included in dev and in Vercel preview builds. Vercel sets `VERCEL_ENV` for every build, so `VERCEL_ENV === "preview"` tells a preview from production. Source: [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).

## `astro.config.ts`

- `inlineStylesheets` is `"always"`, so a preloaded page includes its styles. With separate files, Resume opened unstyled until its stylesheet arrived, for about 150ms when the server took 150ms. Source: [inlineStylesheets](https://docs.astro.build/en/reference/configuration-reference/#buildinlinestylesheets).
- Rejected: one shared stylesheet through Vite's `cssCodeSplit: false`. It puts the lab's styles on every page of Vercel preview builds.
- `trailingSlash` is `"never"`, so `Astro.url`, the canonical links and the sitemap say `/about`, like the folder's links. With the default, built pages report `/about/`. Astro doesn't redirect prerendered pages itself, so `vercel.json` sends `/about/` to `/about`. Sources: [trailingSlash](https://docs.astro.build/en/reference/configuration-reference/#trailingslash), [Vercel trailingSlash](https://vercel.com/docs/project-configuration/vercel-json#trailingslash).

## `stylelint.config.js`

- Stylelint ignores `src/lab/**`. Explorations skip accessibility and polish, so the lab isn't held to the site's rules. A piece meets them when it moves into the site.

## `src/layouts/site.astro`

- In windows larger than 1440×900, the wide layout grows as if zoomed, up to 1.6×, which the owner chose in the lab (2026-12-03). The root font size is multiplied by the window's size against 1440×900, so the folder, the text and the spacing grow together and follow the reader's own text size.
- The scale divides one length by another, as in `100vw / 1440px`, which needs Chrome 140, Firefox 158 or Safari 26. Older browsers drop the declaration and keep the 1440 sizes. Source: [caniuse](https://caniuse.com/mdn-css_types_calc_typed_division_produces_unitless_number).
- The page stops growing at 52rem, and the space between the bookmarks and the page at 8rem. Past those, the folder and the page stay together and the rest of the window is shared out on both sides. The page moves in from the edge only by the part of the window beyond 1440 wide, so windows 1440 wide or narrower look as before, short ones included.
- A page that leaves to the right travels its own width, its distance from the window's edge and 48px more, so it clears the window wherever it sits.

## `src/components/folder/folder.astro`

- The wide-layout media query is repeated here, in `links.astro`, `src/layouts/site.astro`, `src/components/page-sheet.astro` and `src/components/resume/nameplate.astro`, because CSS can't share a media query. Change all five together.
- The narrow scene is 20rem wide, 1.25rem more than the folder on each side, so the LinkedIn and GitHub tabs fit next to the folder with large text too. At 320px with normal text the folder isn't scaled.
- During the motion the bookmarks are a copy on top of the cover, so the copy is cut at the folder's edge and `.tails` draws the hidden ends under the cover. Without this the folder's edge jumps by 5px on phones when a page opens and closes. There the tails reach 2px past the edge, under the copy, so rounding can't open a gap. A longer reach covers the bookmarks' labels for a frame in Safari's engine.
- On wide layouts the bookmarks are cut by their own `clip-path` while they ride, not by their view transition group's. Firefox (159 and 161) draws nothing of a group whose `clip-path` lies wholly outside the group's box, and there the visible part is all past the box's right edge. Phones keep the cut on the group: cut on the element, its edge is drawn 1px soft during the motion in Chrome.
- The folder fades in under a page-coloured veil (`.scene::after`), not with its own `opacity`. An element with an `opacity` animation limits what `backdrop-filter` blurs inside it. The folder's edge was crisp while it faded in and then turned soft in Safari's engine, and stayed crisp for good in desktop Chrome. Source: [backdrop root](https://drafts.csswg.org/filter-effects-2/#BackdropRoot).
- In Firefox the cover opens flat, by 15° instead of 22°, which the owner chose (2026-12-03). Firefox (159 and 161) blurs what's behind a cover turned in 3D as if it were turned too. So the photo and the note slid with the cover. A flat turn blurs them in place. It's a `scaleX` by the cosine of the angle, not a `rotateY`, so the folder keeps its `perspective` and the flap stays turned in 3D. `@supports (-moz-appearance: none)` picks out Firefox, because the bug is in Firefox's drawing and no feature check can find it.
- The white paper and the bookmark tail start their animations when `data-page` changes, not when `data-change` is set. `data-change` is set a frame earlier, so they would run ahead of the sheet.
- On wide layouts the bookmarks come out with the cover on hover. On screens that can't hover, such as an iPad held sideways, they rest out and the cover stays closed, which the owner chose (2026-12-03) over resting the whole folder open. Touch laptops report hover through their trackpad, so they keep the hover.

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
- The tour stops after two rounds, which the owner chose (2026-12-03). Touring, the globe kept a 4-times-slower phone main thread about 20% busy; paused, 1%. A round ends each time the tour leaves Dubai, so it always stops on Dubai, even when play was pressed partway through a round.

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
- A touch that moves more up or down than sideways is left to the page, so the page scrolls past the globe. Once it has moved more sideways, it turns the globe until the finger lifts: `touchmove` is cancelled while it drags. `touch-action: pan-y` alone didn't hold it, because Safari on iPhone started scrolling when a sideways drag turned upward (2026-12-03).
- A touch left to the page is still watched, not dropped, and the browser ends it when it scrolls. A swipe that starts slightly downward then turns the globe once it goes sideways.
- `touchmove` is cancelled only for one finger, so a pinch over the globe still zooms the page.

## `src/components/globe/globe.ts`

- Hovering picks the nearest dot only when the pointer itself moved and the globe isn't turning. A dot that slides under a still pointer would otherwise replace the town that was just clicked.
- Clicks and taps go to the nearest dot within 22px, because Batumi and Tbilisi are about 8px apart and can't both be full-size targets.
- A turn of the loop always finishes, even under the pointer: frozen halfway, the label already showed the next town.
- Pixel density is compared in every frame. A `resolution` media query didn't fire in Chromium's device emulation.

## `src/components/page-sheet.astro`

- The scroll fades have a duration of `1s`, which a scroll timeline ignores. Without one, the production build writes `animation-duration: 0s`, and both fades stay on.
- The fades are 64px, or 12% of the window's height in windows under 533px tall, phones held sideways included. At 400% zoom a 1280×800 window is 200px tall in CSS pixels, and two 64px fades covered all but one line of the 126px text box.
- On phones the sheet's corner is cut with a `mask`, which also cuts its `box-shadow`, so the shadow comes from `.shadow`, a layer behind the sheet. A shadow `filter` on `.page`, the element the view transition captures, made the sheet vanish halfway through closing (seen at 10 times slower in the lab, 2026-12-02).
- The shadow is a picture, `sheet-shadow.svg`, stretched around the sheet with `border-image`, not a `drop-shadow` filter. During a move Chrome draws the new page live, so a filter runs again on every frame. On a Nothing Phone (A059, Chrome 158, 120 Hz) the filter dropped 50–55% of frames when opening and switching pages, and the picture 20–34% (measured over USB on a production build, 2026-12-03). A plain `box-shadow` was as fast, but it can't follow the cut corner.
- The SVG's blur sizes are the filter's blur lengths used as `stdDeviation` as they are. That matched the filter in Chrome pixel for pixel at the sheet's edge; half of each, the usual `box-shadow` rule, came out much fainter. The owner chose Crisp edge (2026-12-03): the filter's outline and close shadow, with the wide shadow at 3.5% instead of 5% and a blur of 36 instead of 30. An earlier Softer version at half strength everywhere left the sheet's edge almost invisible on cream.
- The close and wide shadows fade in around the corners further than the corner slices reach, so the stretched edge slices carry a little of that fade. Just below the fold the right edge is 1–2 shades lighter than the filter's for about 70px. Corner slices deep enough to hold the whole fade would be about 160px into the sheet and get squeezed on 320px-wide phones.
- The SVG draws a 180-unit sheet in a 420-unit box, 120 units from each edge, enough for the wide shadow's spread and offset. The corner is cut by 48 units like `--fold-size`. It's 1260px wide, three times its units, because Chrome drew a picture at its unit size blurred and jagged on a phone's screen. So `border-image-slice: 504` is 168 units: 120 of margin and 48 of fold. `--shadow-reach` is the 120-unit margin in rem, so the shadow grows with larger text, as the fold does. Change the SVG's margin and cut together with `--shadow-reach` and `--fold-size`.
- Print uses the phone layout, because an A4 page is narrower than the wide layout's breakpoint. The print rules switch off the fold, the mask and the shadow layer.
- On wide layouts "Back to the folder" is hidden until it has keyboard focus, because a click outside the sheet or Esc closes it. Both need JavaScript, so with JavaScript off the label always shows. That rule undoes the hiding under `(scripting: none)` instead of hiding only under `(scripting: enabled)`. Browsers without the `scripting` feature, such as Safari before 17, skip both, and the second would show the label to everyone there. Source: [scripting](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/scripting).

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

## `scripts/resume-pdf.ts`

- Chrome's print to PDF always writes its own browser string as the creator and has no author, so pdf-lib relabels the printed file. pdf-lib's last release, 1.17.1, is from 2021; it only edits the labels here.
- The PDF is printed tagged, as the earlier hand-printed one was, so screen readers keep its structure and language.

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

- Opening or switching to a sheet puts focus on its text, and so does a direct visit. Space, Page Down and the arrow keys scroll the focused element's scroll box, and only the sheet's text scrolls on this site. With focus left on the bookmark or the body, the keys did nothing.
- The sheet's text shows its focus ring only when the element that started the change showed one, so a click or tap leaves no ring. Safari's engine rings an element focused by script after a click, because a clicked link doesn't take focus there. The `focusVisible` option of `focus()` needs Chrome 145, Firefox 104 or Safari 18.4; older browsers ignore it and choose for themselves. Source: [focus()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus).
- Closing a sheet while reading it puts focus on that sheet's bookmark. The 404 sheet has no bookmark, so closing it puts focus on the folder's first bookmark, the folder's first stop in the tab order.

## `src/analytics.ts`

- Analytics uses the package's generic `inject()`, not its Astro component (`@vercel/analytics/astro`). The component renders a `<vercel-analytics>` element meant for `<head>`, but the HTML parser moves unknown elements into `<body>`. `swap.ts` never replaces the body, so the component counted only the first page load. The injected script counts each `pushState` and `popstate`, so every page switch, back and forward is one view. Source: [Vercel Web Analytics package](https://vercel.com/docs/analytics/package).
- The script tag that `inject()` adds to `<head>` is removed on the first page switch, because the new page's head doesn't have it. The script has already run by then, so tracking continues.
- `PUBLIC_VERCEL_OBSERVABILITY_BASEPATH` and `PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG` are set by Vercel, not this repo. They're passed to `inject()` the same way the package's Astro component passes them (`dist/astro/index.astro` in `@vercel/analytics` 2.0.1).
