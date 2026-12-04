# To do

- **Tests:** add a test runner; the first candidates are opening, switching and closing a page (clicks, Esc, back and forward, quick clicks).
- **Scend link:** the Resume sheet says "work in progress, link coming later"; when Scend is online, link its name and remove that note.
- **Projects page:** left out of the first version; when it returns, add it to `src/data/pages.ts` with a page and colours of its own, and fit a third bookmark back into the folder.
- **Sideways phones:** an open page is only about 300px tall there, and on large phones (from 880px wide) the folder shrinks so much that the bookmarks are 24px tall with 7px labels; decide whether they need their own layout.
- **Firefox workarounds:** three work around drawing bugs seen in Firefox 159 and 161. The cover opens flat by 15° in `folder.astro`. On wide layouts the bookmarks and the profile tabs are cut on the elements, not on their view transition groups (`bookmarks.astro`, `links.astro`). The arc is given twice in `globe/title.astro`. When a new Firefox draws them right, remove each one as `DECISIONS.md` explains.
