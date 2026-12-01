# Resume page

**Goal:** the prototyped resume becomes the real Resume page, with a working PDF download.
**Out of scope:** text for About and Projects, Scend's link (it isn't online yet), a phone number, and scanning the PDF with a job-application system.

**Tests:** none yet, because the site has no test runner (it is on the to-do list). Each step is checked in the browser, with lint, the type check and a production build.

## Steps

- [x] 1. **Bookmark title on every page**
  - Changes: About, Resume and Projects get the bookmark title in their own colours, and 36px margins (smaller on phones).
  - Decisions: one shared component inside the sheet. Each page's colours have one source, which the folder's bookmarks and the titles share.
  - Check: open all three pages on desktop and phone. Opening, switching and closing still move as before.

- [x] 2. **Our own Burj Al Arab** (not needed: the owner kept the current icon and has a licence for it)
  - Changes: a new icon drawn from scratch, in the same box, size and line thickness.
  - Decisions: I show it next to the current one, and you approve it before it goes on the page.
  - Check: compare both at real size and close up.

- [x] 3. **The resume on the page**
  - Changes: the Resume page shows everything from the prototype: header, summary, Core expertise, Work experience and Education.
  - Decisions: Astro components and plain CSS, no React. The text lives in a content collection (Astro's checked content files), as decided earlier, so a missing or wrong field fails the build. The AngularJS icon's licence notice ships with the site. The download icon appears in step 5, with its file.
  - Check: the page next to the prototype at 1440 × 900 and on a phone; the same text, gaps and sizes.

- [x] 4. **Every state and accessibility**
  - Changes: hover, keyboard focus and pressed states for every link. Contact icons get larger tap areas without looking larger. The page works with larger text and in high-contrast mode.
  - Decisions: a temporary stress version (very long names, many tags, missing parts, other scripts) shows what breaks, and isn't kept.
  - Check: a short table of what was checked, what broke and what was fixed.

- [x] 5. **The PDF and the download**
  - Changes: the download icon saves the PDF. Printing the Resume page from a browser gives the same clean layout.
  - Decisions: the page itself has a print layout (A4, no bookmark or folder, written-out contacts). The saved PDF was printed from that layout. The owner didn't want a script for it (2026-12-01): they print the page again after a text change, as the README says.
  - Check: download the file from the page, look at both pages, click its links, and copy its text.

- [x] 6. **The folder's CV**
  - Changes: the small CV behind the frost gets much less text, in larger letters, so you can tell there's text under the frost without reading it.
  - Decisions: short lines based on the resume, not a copy of it. I show three text sizes on the real folder, and you pick one.
  - Check: the folder closed and opened, on desktop and phone, and the motion still looks right.

- [x] 7. **Cleaning up**
  - Changes: both lab pages (the sheet and the PDF) are removed, after you approve the real page.
  - Decisions: the movable Controls panel stays, because every exploration uses it. The notes and the to-do list are updated.
  - Check: the lab opens, and the production build contains the Resume page and the PDF but no lab code.
