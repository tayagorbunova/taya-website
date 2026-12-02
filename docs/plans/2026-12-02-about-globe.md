# About page: the globe

**Goal:** the prototyped globe becomes the real About page: it works everywhere the site does, and opening About stays as smooth as it is now.
**Out of scope:** the final text for the towns (samples until the owner writes it), other sections on About.

**Tests:** none yet, because the site has no test runner (it is on the to-do list). Each step is checked in the browser, with lint, the type check and a production build.

## What the test showed

Measured on 2026-12-02 on this Mac, in a throwaway production build, in Chromium and Safari's engine (WebKit 27.2). "Slow" is Chromium slowed down 6 times. No real phone was tested.

| Question                                                          | Result                                                                                |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Does it start and stop with the page?                             | Yes, in both: open, switch, back, close, direct link and quick clicks, with no errors |
| Wait from click to motion, no globe                               | Chromium 17ms, slow 75ms, WebKit 38ms                                                 |
| The same, starting the globe while the sheet opens                | 94ms, slow 454ms, WebKit 107ms: too slow                                              |
| The same, starting it after the sheet has opened                  | 20ms, slow 78ms, WebKit 36ms: as without a globe                                      |
| Time to start it, with the prototype's map and with a smaller map | 68ms and 28ms, slow 366ms and 108ms, WebKit 49ms and 26ms                             |
| Frames while it turns                                             | Smooth: about 17ms in both, 21ms slow                                                 |

## Steps

- [x] 1. **The globe on the real About page**
  - Changes: About shows the globe, its dots and the town label, at the owner's values. A still first picture is there from the start, so the globe is never blank while the sheet opens.
  - Decisions: an Astro component, plain CSS and a small script, no React and no library. The globe starts only after the sheet has opened, and stops when About closes. It doesn't need a land map any more (changed while building): the coastlines are drawn directly as shapes, so nothing has to be prepared, the edges are sharp, and the still first picture comes from the same code at build time. The towns and their text live in a content file checked at build time, like the resume. About's styles load with the sheet, never after it.
  - Check: open, switch, close, back and direct link in Chromium and WebKit. The same measurements as above: the wait from click to motion stays as it is without a globe.
  - Result: click to motion takes 12ms in Chromium, 72ms slowed down 6 times and 24ms in WebKit. Turning runs at 17ms a frame, 18ms slowed down.

- [x] 2. **Every state and accessibility**
  - Changes: the dots and the play button work with the keyboard, and the dots have larger tap areas. With reduced motion the globe stays at Dubai and doesn't loop. Without JavaScript the towns show as a readable list. The page fits small phones and large text.
  - Decisions: screen readers get the towns as a list, and the loop doesn't announce every town. The globe rests when the browser tab is hidden or the globe is out of view.
  - Check: a short table of what was checked, what broke and what was fixed, including 320px, 200% zoom, high contrast and printing.
  - Result: passed in Chromium and WebKit. About's styles crossed the size where Astro puts them in a separate file, so every page now carries its styles in its own HTML (the owner's choice, one configuration line). This also fixes Resume's late stylesheet. A second fresh review of the whole page found ten more problems, mostly in how presses, drags and hovering work together; all are fixed and its tests pass in both engines at 1x and 2x.

- [x] 3. **A real phone**
  - Changes: none, unless it isn't smooth.
  - Decisions: the owner opens the preview on their iPhone. If it stutters, the globe draws fewer pixels on phones first.
  - Check: the owner's yes.
  - Result: the owner tried the Vercel preview on their iPhone and said it looks good. Nothing changed.

- [x] 4. **Cleaning up**
  - Changes: the lab exploration is removed, after the owner approves the real page.
  - Decisions: the notes, the README and the decisions file are updated, with the map's source (Natural Earth, public domain).
  - Check: the production build has the globe and no lab code.
  - Result: `src/lab/about` and its registry entry are removed. The map's source was already in the decisions file, and the README needed no change.
