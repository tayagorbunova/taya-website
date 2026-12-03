# Review findings

Findings from the launch review in `docs/review-checklist.md`, grouped by area for the fix sessions in step 4 of `docs/plans/2026-12-02-launch.md`. Screenshots for each finding are on the [Rounds 0 and 1 report](https://claude.ai/artifact/NRzMrFiedrBZugxeVsskhn) and the [Round 2 report](https://claude.ai/artifact/WQNYN4JhNfJ9QDtNpGDQQU).

| Round               | Status                                                |
| ------------------- | ----------------------------------------------------- |
| 0, setup            | Done, 2026-12-03                                      |
| 1, automated sweep  | Done, 2026-12-03                                      |
| 2, motion and speed | Done, 2026-12-03                                      |
| 3, your devices     | Phones and iPad done, 2026-12-03; Content not started |
| 4, BrowserStack     | Not started                                           |

Browsers used in rounds 0 and 1: Chrome 158, real Firefox 161 (headless, for pages and opening a page), and Playwright's Firefox 159 and WebKit 27.2. Real Safari 26.5 wasn't run, because starting safaridriver was blocked; every Safari result in round 1 comes from WebKit.

Browsers used in round 2: Chrome 158, real Safari 26.5 through safaridriver, real Firefox 161 through WebDriver BiDi, and Playwright's Firefox 159 and WebKit 27.2. Safari's window stays at 1440×851 on this Mac, so other Safari sizes load the site in a frame and crop a full-window screenshot.

Devices in round 3: Taya's iPhone and iPad in Safari, and her Nothing Phone in Chrome, following the [device checks](https://claude.ai/artifact/DdCqc5cmYAwwixnALRaQcY). The findings below come from the steps she flagged.

## Accessibility

### Keyboard doesn't scroll an open page

- **Rank:** fix before launch
- **Where:** Chrome 158, Firefox 159, WebKit 27.2, at 390×844 and 1440×900, on About and Resume; confirmed in Safari 26.5 at 1440×851 in round 2
- **Steps:** open the home page, click or tap the Resume bookmark, then press Space, Page Down, ↓ or End.
- **Visitor sees:** nothing moves. Focus stays on the bookmark (on the page body in WebKit). Page Down works only after clicking inside the text.
- **Should see:** the page scrolls straight away, as it does with the mouse wheel or touch.
- **Status:** fixed; opening a page puts focus on its text.

### Two globe towns can't be picked

- **Rank:** fix before launch
- **Where:** all three engines, at 390×844 and 1440×900, on About
- **Steps:** open About, pause the globe, then click or tap St. Petersburg's dot and Batumi's dot.
- **Visitor sees:** Moscow's dot covers St. Petersburg's, and Tbilisi's dot leaves 3px of Batumi's, so the click picks the neighbour. axe's target-size rule (WCAG 2.2, 2.5.8) also flags Vladivostok and Yekaterinburg as partly covered. Tab still reaches all nine towns. Lighthouse's touch-target check flags four dots too, which puts About at 97 for accessibility.
- **Should see:** every town can be picked by mouse and touch.
- **Status:** works as it is. A click or tap picks the dot nearest the pointer, not the button on top, so only tools that go by the top button fail. Taya picks Batumi and Tbilisi fine on her phone (2026-12-03). axe and Lighthouse still flag the dots.

### One line of text at 400% zoom

- **Rank:** fix before launch
- **Where:** Chrome, in a 1280×800 window at 400% (320×200 CSS pixels), on About, Resume and 404
- **Steps:** open About in a 1280×800 window and zoom to 400%.
- **Visitor sees:** the page's tab and the bookmarks fill most of the height, so one line of text shows at a time. On the 404 page the bookmarks cut through "Nothing here". Nothing overflows sideways, so WCAG's reflow rule passes.
- **Should see:** several lines of text at once.
- **Status:** fixed; the fades are at most 12% of the window's height, so three to four lines are readable at 400%.

## Layout

### Open page drifts away from the folder on wide screens

- **Rank:** fix before launch
- **Where:** Chrome, with the same layout in Firefox and WebKit, from 1920 wide, on every open page
- **Steps:** open `/resume` in a 2560×1440 window.
- **Visitor sees:** the folder stays 280px wide left of centre. The page sits 24px from the right edge and grows to 1312px, so the dates sit far from their text. The gap between folder and page is 175px at 1280, 208px at 1440, 363px at 1920, 513px at 2560 and 953px at 3440.
- **Should see:** the folder and the page read as one group at every width.
- **Status:** fixed; above 1440×900 the folder and page grow together up to 1.6×, the page stops at 52rem wide and the gap at 8rem, and spare room is shared on both sides (Taya chose Scaled in the lab).

### Home folder looks small on large screens

- **Rank:** polish, Taya's call
- **Where:** all engines, from 1920 wide, on the home page
- **Steps:** open the home page in a 2560×1440 window.
- **Visitor sees:** the folder is 280px wide at every desktop size.
- **Should see:** Taya's choice; it may be right as it is.
- **Status:** fixed with the finding above; the folder grows with the window, to 448px at 2560×1440.

## Navigation

### With JavaScript off, a desktop page has no way back to the folder by mouse

- **Rank:** polish, Taya's call
- **Where:** Chrome 158, Firefox 159 and WebKit 27.2, on every wide layout (from 880 wide), on About, Resume and 404
- **Steps:** turn JavaScript off, open `/about` in a 1440×900 window, and try to get back to the home folder with the mouse.
- **Visitor sees:** clicking the folder, clicking outside and Esc do nothing, because they need JavaScript. "Back to the folder" shows only on keyboard focus (five Tabs, then Enter works). Only the browser's Back button returns home, and not after a direct visit.
- **Should see:** a mouse path back to the folder, as phones have with the folded corner. Or Taya decides that's fine with JavaScript off.
- **Status:** fixed; with JavaScript off, wide layouts show "Back to the folder" at the sheet's top right. With JavaScript on it still shows only on keyboard focus.

### iPad sideways has no way to a bookmark

- **Rank:** fix before launch
- **Where:** iPad, Safari, sideways; the same wide layout on every touch screen from 880 wide, such as iPad split view, touch laptops and the largest phones held sideways
- **Steps:** hold the iPad sideways, open the home page, and try to open Resume.
- **Visitor sees:** the bookmarks show only on hover, so they never appear. A tap on the folder opens About, and Resume needs a second tap from there.
- **Should see:** every bookmark one tap away. Taya suggests showing the bookmarks in full on touch screens; the look goes to the lab first.
- **Status:** fixed; on wide screens that can't hover the bookmarks rest fully out and the cover stays closed (Taya's choice, without the lab).

## Globe

### The globe turns back after a drag

- **Rank:** fix before launch
- **Where:** iPhone, Safari, and Nothing Phone, Chrome, on About
- **Steps:** open About, drag the globe to another part of the world, and let go.
- **Visitor sees:** the globe follows the finger, then turns straight back to the town it was on. The tour carries on from its current stop when the drag ends.
- **Should see:** Taya's choice of what a drag leaves behind, such as staying put for a while, carrying on from the nearest town, or pausing.
- **Status:** fixed; after a drag the globe stays where it was left for 4 seconds, then carries on with its tour (Taya chose Stay put).

### A dark box flashes when you tap the globe

- **Rank:** fix before launch
- **Where:** iPhone, Safari, on About
- **Steps:** open About and tap a town's dot.
- **Visitor sees:** a dark box around the tapped spot. It looks like Safari's own tap highlight: the dots and the pause button are buttons, and only the folder and the folded corner turn the highlight off.
- **Should see:** no browser highlight on any tappable part of the site.
- **Status:** fixed; `global.css` turns the highlight off for the whole site.

## Speed on real phones

### Moves are less smooth on the Nothing Phone

- **Rank:** to measure
- **Where:** Nothing Phone, Chrome, opening, closing and switching About and Resume
- **Steps:** open About, close it with the folded corner, then open Resume and switch to About.
- **Visitor sees:** the moves stutter a little; not badly, but clearly less smooth than on the iPhone or a desktop.
- **Should see:** moves as smooth as on the iPhone. Round 2 kept 60 frames a second in Chrome with the CPU 6 times slower, so the cause is more likely the phone's drawing than the scripts. Record the moves on the phone itself through Chrome's remote debugging over USB.
- **Status:** improved; the sheet's shadow filter was redrawn every frame of a move. It's now a picture, which halves the frames dropped when opening and switching pages on the phone (Taya chose the Crisp edge strength). Even with no shadow at all 13–19% still drop at 120 Hz.

### The globe uses battery while idle

- **Rank:** to measure
- **Where:** iPhone, Safari, on About
- **Steps:** open About and leave the globe on screen for about 6 minutes, with the phone unlocked.
- **Visitor sees:** the battery fell from 34% to 32%, and the phone got slightly warm.
- **Should see:** no more drain than the screen alone. Round 2 measured the globe at 5–6% of a 4-times-slower main thread, so compare with the same 6 minutes on the home page, where the globe isn't drawn.
- **Status:** fixed; the globe tours its route twice, about 42 seconds, then pauses on Dubai and the play button starts two more rounds. On a 4-times-slower main thread the globe took about 20% while touring and takes 1% once paused, against 0.3% on Home (Taya chose two rounds).

## Build and files

### WebKit warns that the font preload went unused

- **Rank:** polish
- **Where:** WebKit 27.2 only, every page, on about half of loads
- **Steps:** open any page with the console open and wait three seconds.
- **Visitor sees:** a warning that `/_astro/fonts/c9f987a5c9313a47.woff2` was preloaded but not used within a few seconds. The font downloads once and is used.
- **Should see:** a clean console. Check once in real Safari.
- **Status:** works as it is. WebKit fetches same-site fonts in no-cors mode, so it can't use the CORS preload that Chrome and Firefox use, and on repeat visits it downloads the 20KB font a second time. Removing the preload would clear the warning but start the font 5–20ms later in every browser, more on slow networks (Taya chose to leave it, 2026-12-03).

### Resume PDF names headless Chrome as its creator

- **Rank:** polish
- **Where:** `/taya-gorbunova-resume.pdf`
- **Steps:** open the PDF's document properties.
- **Visitor sees:** title "Resume | Taya Gorbunova", no author, and Creator set to the HeadlessChrome 158 user agent. Nothing else private is in the file.
- **Should see:** Taya as author, a title that reads well as a document, and no browser string.
- **Status:** fixed; `pnpm resume-pdf` prints the PDF and labels it "Taya Gorbunova, Product Engineer" by Taya Gorbunova, with no creator or producer.

## To confirm by eye

- **Frosted cover:** headless Firefox (159 and real 161) and WebKit draw the photo, note and CV under the cover sharp, and the About label shows; Chrome blurs them. Round 2: real Safari 26.5 blurs it like Chrome, so in Safari the sharp cover was only how WebKit takes screenshots. Open the home page once in Firefox; if it's sharp there, it becomes a finding. Done 2026-12-03: Taya saw it look right in Firefox, so the sharp cover was only how headless Firefox takes screenshots.
- **Closing by tapping the folder:** in WebKit at 390×844 the tap landed on the Resume bookmark, which covers most of the folder strip that shows under an open page. Try it on the iPhone in round 3. Done 2026-12-03: on Taya's iPhone a tap on the folder strip closes the page.
- **SKB Kontur link:** `https://kontur.ru/` refused the script with 403; open it once by hand. Done 2026-12-03: in a real browser it opens Kontur's home page with no redirect.

## Not covered yet

- Firefox's drawn frames of the moves. Its screenshots leave out view transitions, and the session can't record the screen. Its animation values matched Chrome's frame by frame on the switch back to About.
- Reduced motion in real Safari, which is a system setting; WebKit and real Firefox passed.
- Safari's console, which safaridriver can't read, so the font preload warning above is still unchecked in real Safari.
- The iPad upright size (820×1180) in real Safari, which doesn't fit its 851px-tall window.
- Round 3's Content checks: proofreading, the CV, the PDF's wording, search previews and favicons.
- Whether the device steps Taya didn't flag passed, including VoiceOver and TalkBack.
- Everything in round 4, and section 10's offline, mouse-and-touch, translation and reader checks.

## Passed in round 1

Sizes from 320 to 3440 with no sideways overflow; home closed and on hover; opening, switching and closing pages in every way; Back and Forward; direct visits and reloads; quick repeated clicks; Cmd-click; profile, email and company links; printing the Resume (two A4 pages); the globe apart from the finding above; the plain swap without view transitions; no console errors or outside requests; axe apart from the globe; text contrast, checked by pixel; keyboard order and focus; 200% zoom and larger text; forced colours; touch targets apart from the globe; titles, headings, landmarks, language and page-change announcements; JavaScript off on phones; no lab or React in the build; canonical links, sitemap and robots; no metadata in the shipped photo; no leftover placeholders.

## Passed in round 2

Every move paused at 0, 25, 50, 75 and 100% in Chrome and real Safari at 1440 and 390 wide, with no jump when a move starts or ends; 60 frames a second through every move in Chrome with the CPU 1, 4 and 6 times slower, and nothing changing after a move ends; reduced motion in Chrome, WebKit and real Firefox, where pages switch at once and the globe stays still; Lighthouse 100 for speed, best practices and SEO on every page, phone and desktop; first visits on slow 4G and 3G, where the text shows in the matched fallback font and nothing moves when Afacad arrives; 120 KB for a first visit including the other pages fetched ahead, 1.6 KB for a repeat visit on the preview; taps start a move within 117 ms with the CPU 6 times slower; the globe idles at 5–6% of a 4-times-slower main thread; memory flat after 50 opens and closes; real Safari pages, moves, Back and Forward, Tab order, Esc and the globe; resizing across every layout switch in Chrome (72 steps) and Safari (57 steps), also in the middle of a move; every page with JavaScript off on desktop, reached by hover or Tab.

## Decided in round 3

- Quick taps during a move do nothing until the move ends. Taya kept this; `DECISIONS.md` explains it under `src/page-transition/clicks.ts`.
- Chrome's forced dark mode on the Nothing Phone leaves the site light, as it is meant to look.
