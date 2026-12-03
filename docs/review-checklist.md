# Review checklist

Everything the launch review covers. Tick what you want, then paste those sections into a session.

Who does each item:

- **agent**: an agent can do it alone on this Mac.
- **you**: needs your hands, your devices or your judgement.
- **nice to have**: low risk for this site; do it if there's time.

## How the review runs

- **Setup:** the agent reviews the production build (`pnpm build`, then `pnpm preview`), never the dev server. It runs Playwright with `npx` from outside the repo, so the project gets no new dependency.
- **Browsers:** the agent uses the real browsers wherever a script can drive them. Chrome goes through Playwright. Safari goes through safaridriver, once you turn on "Allow remote automation" in Safari's Develop settings. Firefox goes through geckodriver, a download that needs your OK. Playwright's own WebKit and Firefox builds are close to Safari and Firefox but not the same. The agent uses them only for what the real browsers can't fake, such as phone sizes with touch, reduced motion and forced colours.
- **Round 1, automated sweep (agent):** screenshots, errors, accessibility, the build's contents and files.
- **Round 2, motion and speed (agent).**
- **Round 3, your devices (you):** the agent gives you a short script for each device to open on the phone.
- **Round 4, BrowserStack (you):** everything there in one sitting, so the free trial's time goes far.

Looking at screenshots is what uses the most of your Claude plan, so the agent keeps it down:

- Scripts compare the screenshots, and the agent opens only the ones they flag, such as Safari and Chrome differing at 390px.
- Screenshots are combined into contact sheets, about 20 small ones in one image, so one look covers a page at every size.
- Each round runs in a fresh session, because a long session sends its whole history again at every step.
- After round 1, the agent reports how much of the 5-hour and weekly limits it used, before round 2 starts.

## Findings

Each problem is one finding, listing every browser where it appears. Each finding has:

- a rank: **blocker** (broken, or wrong content), **fix before launch**, or **polish**
- a screenshot or recording
- the browser, device and size
- steps to reproduce
- what the visitor sees, and what they should see

## 1. Browsers

- [ ] Safari on macOS, latest (agent)
- [ ] Chrome on macOS (agent)
- [ ] Firefox on macOS (agent)
- [ ] Safari on iPhone (you)
- [ ] Safari on iPad (you)
- [ ] Chrome on Android, on the Nothing Phone (you)
- [ ] Chrome, Firefox and Edge on Windows, where fonts and scrollbars differ (you, through BrowserStack)
- [ ] Samsung Internet on Android, which can force its own dark mode (you, through BrowserStack)
- [ ] An iPhone on iOS 17, which has no view transitions (you, through BrowserStack)
- [ ] Browsers without view transitions get the plain page swap (agent, faked in each browser)

## 2. Screen sizes and orientation

- [ ] Smallest phones, 320 and 375 wide (agent)
- [ ] Common phones, 390 to 430 wide (agent)
- [ ] Phones held sideways, including the largest that switch to the wide layout (agent, then you decide on the look)
- [ ] iPad upright and sideways (agent, then you on the real iPad)
- [ ] Laptops at 1280, 1440 and 1920 (agent)
- [ ] Very large and ultrawide screens, 2560 and up (agent)
- [ ] Short windows, such as a laptop browser 600px tall (agent)
- [ ] Resizing the window while a page is open, across every layout switch, which also covers iPad split view and Stage Manager (agent, then a quick look on the iPad by you)
- [ ] Rotating the phone and the iPad while a page is open (you)
- [ ] Pinch-zoom on phones, and zooming back out (you)
- [ ] Notch, Dynamic Island and home bar: nothing important sits under them (you)
- [ ] iOS Safari's toolbar collapsing and expanding while you scroll a page (you)

## 3. Every page and every state

- [ ] Home with the folder closed, and the folder on hover (agent)
- [ ] About, Resume and the 404 page, each opened from the home page (agent)
- [ ] Switching straight from one page to another (agent)
- [ ] Closing a page in every way: the folded corner, Esc, tapping outside, tapping the folder (agent)
- [ ] Scrolling inside an open page: mouse wheel, trackpad, touch, Space and Page Down, the iOS bounce (agent, then you on the phones)
- [ ] Back and forward through several pages (agent)
- [ ] Leaving to LinkedIn and coming back with Back (agent)
- [ ] Direct visits and reloads on `/about`, `/resume` and a wrong address (agent)
- [ ] Quick repeated clicks and taps during a move (agent)
- [ ] Opening a bookmark in a new tab with Cmd-click or a long press (agent)
- [ ] No hover look stuck on after a tap on touch screens (you)
- [ ] LinkedIn, GitHub and email links: correct addresses, open where you expect (agent)
- [ ] Company links on the Resume page (agent)
- [ ] Printing the Resume page (agent)
- [ ] The globe: every town, the pop-up, dragging or turning it, leaving it idle (agent)

## 4. Motion

- [ ] Every move paused at 0, 25, 50, 75 and 100%, side by side in Safari, Chrome and Firefox (agent)
- [ ] Moves on a slow phone: Chrome with the CPU slowed 4 to 6 times (agent)
- [ ] Moves on your real phones, at their own refresh rate (you)
- [ ] Reduced motion turned on: pages open and close at once, the globe stays still (agent)
- [ ] Nothing jumps or blinks when a move ends (agent)

## 5. Accessibility

- [ ] Automated scan with axe on every page and state (agent)
- [ ] Keyboard only: tab order, visible focus everywhere, Enter, Esc, where focus lands after closing (agent)
- [ ] VoiceOver with Safari on the Mac (agent, then you listen to it)
- [ ] VoiceOver on the iPhone (you)
- [ ] TalkBack on the Nothing Phone (you)
- [ ] The globe for screen readers and keyboards: can every town be reached and understood (agent)
- [ ] Browser zoom at 200% and 400% (agent)
- [ ] Larger text only, without zoom: browser text size and iOS Larger Text (agent, then you on the iPhone)
- [ ] Colour contrast of all text, including text over the frosted cover (agent)
- [ ] Windows high contrast mode and other forced colours (agent)
- [ ] Touch targets at least 24px, with enough room between them (agent)
- [ ] Page titles, headings, landmarks, the page language and alt text (agent)
- [ ] Page changes are announced to screen readers (agent)

## 6. Content

- [ ] Proofread every word on every page, including the 404 page (you)
- [ ] Dates, job titles, company names and towns match the CV (you)
- [ ] Nothing left over from placeholders or the lab (agent)
- [ ] Page titles and descriptions read well in a search result (you)

## 7. Resume PDF

- [ ] Downloads and opens in Safari, Chrome, Firefox and on the phones (agent, then you on the phones)
- [ ] Says the same as the Resume page (agent, then you read it)
- [ ] Its title and author are right; the author is the headless Chrome user agent today (agent)
- [ ] Its links can be clicked and its text can be selected and copied as real words (agent)
- [ ] Its file name reads well when it's saved (agent)

## 8. Build and files

- [ ] No errors or warnings in the console, and no failed requests, on every page in every browser (agent)
- [ ] The lab and React aren't in the build (agent)
- [ ] No requests to other sites (agent)
- [ ] No private data hidden in files, such as the PDF's metadata or the polaroid's image metadata (agent)
- [ ] Canonical links point to the main address on every page (agent)
- [ ] Favicons: browser tab, bookmarks bar, iPhone home screen, Android home screen (you)

## 9. Speed

- [ ] Lighthouse for phone and desktop on every page, including its SEO score (agent)
- [ ] First visit on a slow network: what shows while it loads, and when the font arrives (agent)
- [ ] Layout shift while loading (agent)
- [ ] How quickly taps respond (agent)
- [ ] Total size of a first visit and a repeat visit (agent)
- [ ] The globe's CPU use and battery drain while idle on a phone (agent, then you)
- [ ] Memory after opening and closing pages 50 times (agent)

## 10. Hard conditions

- [ ] JavaScript turned off: can you still reach every page (agent)
- [ ] Offline, or the connection drops during a move (agent)
- [ ] Forced dark modes don't break it: Chrome's auto-dark on Android, and extensions such as Dark Reader (agent, then you)
- [ ] Devices with both a mouse and touch, faked in Chrome (agent)
- [ ] Browser translation, such as Chrome translating the page (agent, nice to have)
- [ ] Reader mode in Safari and Firefox (agent, nice to have)

## Go live

These need the public site, so they run in the launch plan's go-live step, not in the review.

- [ ] HTTPS works, and HTTP redirects to it
- [ ] www redirects to the main address
- [ ] `/about/` redirects to `/about`
- [ ] A wrong address returns a real 404 status, not 200
- [ ] Sitemap and robots.txt open and list the right addresses
- [ ] Link preview in LinkedIn's Post Inspector
- [ ] Link preview in Telegram, WhatsApp, Slack and iMessage (you)
- [ ] Lighthouse again, on the public site
- [ ] Security headers, checked on securityheaders.com
- [ ] Files are compressed and cached
- [ ] No requests to other sites, apart from analytics
- [ ] Analytics records a visit and sets no cookies
