# Visual direction brief

Where the look of the site stands. Started 2026-11-02 in a Scend session; updated as decisions are made.

## Fresh start (2026-11-02)

The owner is restarting the visual direction from scratch with new references. Everything below this section is kept only as a record: none of its styles, motifs (stamps, postal and office objects, Severance), colours or typefaces carry over, and nothing is assumed until the owner brings and reacts to new references.

What still holds:

- The site: a small personal site with a resume and some fun things.
- The way of working: explorations in the lab at `/lab`, three versions by default named by character, live controls for two to five key values, visuals only until a winner is picked.
- Site copy avoids em dashes.

### New references

| Reference                                                                               | What it is                                                                                                                                                                                                                                               | What the owner takes from it |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Photo: "Meilleurs souvenirs" kit (owner's image)                                        | Frosted translucent sleeves over flat coloured cards (slate blue, teal, coral) with a half-circle thumb cut, a white paper band wrapped round each with small monospace text; a sheet of outlined circles, triangles and squares shows through the frost | The folder for the home page |
| [avara.xyz](https://avara.xyz/)                                                         | Black page, a centred row of four die-cut stickers with thick coloured outlines, logo and tiny links below. Hover tilts a sticker and shows its name in a small pill; stickers can be dragged anywhere                                                   | Website reference            |
| [Adi, "Stamp book animation" (X)](https://x.com/AdityaSur11/status/2105485353133969504) | A small stamp book on light grey with a frosted cover; on hover the stamps peek out of the side, on click the cover swings open and the stamps slide out; three swatches switch the cover colour                                                         | Animation reference          |
| Photo: red vellum over a photo booklet (owner's image)                                  | A stack of photo cards held at one corner by a brass Chicago screw (screw post), with a sheet of translucent red vellum on top that swivels around the screw, like a fan deck. Pale blue background                                                      | To try next (2026-11-02)     |

First brief (2026-11-02): in the centre of the screen, a folder like the one in the photo, with the text "Taya Gorbunova. Senior Frontend Engineer". On hover the folder opens slightly and a couple of stamps show: about, resume, projects.

### Decisions

- **The folder is the whole kit from the photo** (2026-11-02): frosted sleeve, coloured card inside with the half-circle thumb cut, white paper band wrapped round with the name in small monospace.
- **The stamps are postage stamps** (2026-11-02): perforated paper stamps with a picture and a label, like the ones in Adi's stamp book animation.

### Sleeve exploration (`/lab/sleeve`, 2026-11-02)

Shared by all three: a portrait frosted sleeve (backdrop blur over a vivid card, so the card reads pastel and only the thumb cut shows it bright), a white sheet of outlined circles, triangles and squares inside like the photo, a paper band with "Taya Gorbunova." and "Senior Frontend Engineer" in IBM Plex Mono, and three perforated stamps (About with a circle, Resume with a square, Projects with a triangle) in the photo's teal, slate blue and coral. Hover opens it on desktop; a tap toggles it on a phone. Placeholder only: the stamps don't go anywhere yet.

1. **Still life:** the photo's mood. Dark blue-black cloth with a soft light pool, the sleeve lies tilted. On hover the card slides up out of the sleeve and the stamps rise behind it in a small fan. Controls: card colour, frost, tilt, how far the stamps rise.
2. **Showroom:** Adi's product-shot mood. Light grey, upright, a soft floor shadow. On hover the frosted front swings open like a cover and the stamps slide out of the side one after another. Controls: card colour, frost, how far the cover opens, how far the stamps peek.
3. **After dark:** avara's mood. Pure black. On hover the stamps pop out of the top with a springy bounce into a fan above the sleeve; each stamp grows a little under the cursor. Controls: card colour, frost, pop height, fan angle, bounce (calm, springy, boing).

Reactions (2026-11-02): **Showroom is good, keep it for now.** No comment yet on Still life or After dark. The owner is bringing another reference to try next.

### Swivel exploration (`/lab/swivel`, 2026-11-02)

From the red vellum photo. A separate exploration, not a replacement for Sleeve. The owner chose **a fan of cards**: About, Resume and Projects are three cards on one brass screw, with a sheet of coloured vellum on top carrying "Taya Gorbunova." and "Senior Frontend Engineer". On hover (tap on a phone) the stack swivels open around the screw. Each card has real placeholder text from `resume.ts` and its postage stamp from Sleeve.

1. **Swatch book:** closest to the photo. Pale blue paper, portrait cards, screw in the top right corner. The vellum swings furthest and the cards fan out beneath it. Controls: vellum colour (red, cobalt, lemon, mint), tint, fan angle, background (pale blue, stone, white).
2. **Fan deck:** like a paint fan deck. Long narrow strips on warm paper, screw at the bottom; they spread into a wide half circle with the vellum on the far left. Controls: vellum colour, tint, spread.
3. **Darkroom:** near-black with a faint red light; the vellum glows like a safelight. Screw in the top left; the vellum swings up and away one way while the cards fan down the other. Controls: vellum colour, how far the vellum swings, card fan, glow.

Reactions: none yet.

### Workstation sketch (`/lab/workstation`, 2026-11-03)

A project piece rather than a direction: a hand-drawn, interactive sketch of the ANNA Money operations console, with invented data and notes on what Taya built. Spec, safety rules and build plan: [workstation-sketch.md](workstation-sketch.md). The owner doesn't know yet how it should be explored, so six versions are compared, all on one shared sketched console with three looks (pencil, blueprint, wireframe) and a wobble control:

1. **Memo:** a still sketch with a pinned memo; numbered marks (or labels above with leader lines) on the parts; hover or click a part to read its story.
2. **Playable:** the sketch works (chat replies, card freeze, a review that runs, tasks); notes are small pins.
3. **X-ray:** a lens (or split) shows what each part is built from: packages, stores, design-system parts.
4. **Exploded:** the console taken apart into layers, labelled like an assembly drawing.
5. **Time-lapse:** a 2022 to 2026 slider; the console and its repos change year by year.
6. **Zoom:** from an office floor of about 150 people down to one line of code.

Reaction: too much, cartoonish, not the site's vibe. The owner leans towards the blueprint idea: more minimal and clear.

### Workstation drawing (`/lab/drawing`, 2026-11-03)

The console redrawn as a quiet technical drawing that matches the sleeve title page: precise slate hairlines on off-white paper, IBM Plex Mono, numbered balloons with a key, a revisions table, general notes and a title block. Hover tints a part and opens its note. Three versions: **Drawing sheet**, **Cyanotype** (the same sheet as a blueprint) and **Axonometric** (the layers stacked and labelled). Details in [workstation-sketch.md](workstation-sketch.md).

Reaction: looks like every AI-made site; too generic.

### Inside the folder (`/lab/inside`, 2026-11-03)

The owner's own idea: the Workstation project is a paper sheet inside the title-page folder. Click Projects, the folder zooms in, papers fan out, the Workstation one grows into a full sheet of line sketches; hovering a sketch fades the rest and plain text on the right explains it. Two versions: **From the folder** and **Sheet only**.

Reaction (2026-11-03): the sheet "looks kinda promising". This is the direction to refine.

Next step, the sketch itself. The versions are now three sketch styles for the sheet, and a Start control picks whether the folder comes first:

1. **Line:** the plain line drawing.
2. **Greybox:** no outlines; soft filled shapes in a few tones of the line colour, with text as rounded bars.
3. **Graphite:** slightly heavier strokes seen through a fine grain, like pencil on paper.

Detail now has a third option, **minimal**, which drops the stand-in text lines and keeps the shapes.

Reactions: none yet.

### Lab cleanup (2026-11-07)

The owner kept only Sleeve in the lab. Every other exploration was removed, including Swivel, Workstation, Drawing and Inside; their sections here are a record only. The code is in git history: `8e4de3a` is the last commit that has it.

---

## Earlier record (before the fresh start)

## The site

A personal site: resume plus fun things. There aren't many projects to show yet, so it's less a portfolio and more a calm professional page with personality. Content comes later; the visual direction comes first.

The owner isn't a designer and doesn't want a generic, AI-looking site. The working mode: bring real references and clearly different options, and let the owner choose.

## Decided so far

- **Stamps stay as the personal mark.** Any postal or office object can appear, as long as it has a job: an envelope for contact, stamps for projects or fun things, postmarks with dates for the timeline, rubber stamps as punchlines.
- **Monochrome with occasional colour pops.**
- **Calm and professional.** The sweet spot sits between emilkowal.ski (calm, crafted, but too plain) and rauno.me (personality, but too loud).
- **Severance is a reference:** first the clinical spaces (symmetry, white space, calm) and the retro office tech; then the deadpan humour.
- **Humour lives in the words, not the design.** The facts (experience, skills, contact) are never the joke. Labels, small print, rubber stamps and one fun corner carry it. Take Severance's qualities, not its props: no Lumon-style logo, number screen or signature green.

## Reference reactions

| Reference                                    | Reaction                                                    |
| -------------------------------------------- | ----------------------------------------------------------- |
| [rsms.me](https://rsms.me)                   | Yes. White, black type, one tiny colour pop.                |
| [rauno.me](https://rauno.me)                 | Likes it, but too much for this site.                       |
| [emilkowal.ski](https://emilkowal.ski)       | Yes for the calm and craft, but too simple; wants more fun. |
| [lynnandtonic.com](https://lynnandtonic.com) | Not their vibe (old book contents page on paper).           |
| [eatock.com](https://eatock.com)             | Not their vibe (raw, unstyled).                             |

Not yet reacted to: Eatock's [perforated stamp](https://eatock.com/2014/perforated-stamp/), Wim Crouwel's [number stamps](https://www.stedelijk.nl/en/collection/89523-wim-crouwel-cijferzegel), [Machin stamps](https://en.wikipedia.org/wiki/Machin_series).

Unconfirmed inference from the two "no"s: avoid vintage paper and smudgy ink, and avoid raw unstyled looks.

## Directions in the lab

All use the same placeholder content and live in `src/lab/direction/`.

1. **Quiet:** white, symmetrical, lots of space, one typeface; perforated photo frame and postmark dates; one tiny colour pop.
2. **Paperwork:** office objects: ID badge, memo, personnel file, form, interoffice envelope; rubber stamps in one ink colour.
3. **Album:** a dark collector's album page; everything is a stamp held in glassine strips; colour only comes from the stamps.
4. **Poster:** huge type on a strict grid; Crouwel-like number stamps, one flat colour per section (the Machin idea).
5. **Desk:** a desk from above with a note, badge, résumé, envelope, stamp sheet and folder; drag things around, click to open.

Removed: **Terminal** (a retro office screen in a cream casing, monospace panels, amber glow). The owner didn't like it at all (2026-11-02).

### Reactions to the directions (2026-11-02)

- **Album is the baseline**, but light should be the main version, with dark available as a switch.
- Stamps standing on display alone don't make sense: stamps are always _on_ or _in_ something (an album, an envelope, a sheet). The next round explores what they sit on.
- **Poster's colours and typography are liked:** a monochrome base with random pops of bright red, blue and so on, in big tight Inter Tight.
- Quiet is nice but too close to emilkowal.ski.

## Album variations

Six variations of Album in `src/lab/album/`, all light by default with a dark switch, Poster's type and colours, and a colour dial (pops, all colour, mono):

1. **Stockbook:** a light collector's stockbook page; stamps tucked into glassine strips.
2. **Covers:** every entry is an envelope with its stamp, postmark and address.
3. **Postcards:** every entry is a postcard's message side; click to flip to the picture side.
4. **Printed album:** a pre-printed album page with captioned boxes, some still empty ("reserved for your company").
5. **Sheet:** each section is a printed sheet of stamps with margin print and colour registration marks.
6. **Catalogue:** a dense collector's catalogue listing with small stamp pictures and deadpan notes.

The five first-round directions stay at `/lab/direction` for comparison.

## New references (2026-11-02): switching things up

- [avara.xyz](https://avara.xyz/): one black screen holding a row of chunky die-cut sticker characters that show a label on hover; a tiny logo and links; almost no text.
- [Adi, "Folder animation"](https://x.com/adityasur11/status/2105560848580395299): a dark green folder that opens; stamps peek out of a pocket and one lifts out.
- [Adi, "Stamp book animation"](https://x.com/adityasur11/status/2105485353133969504): a small booklet with a frosted cover and a colour picker; it opens and the stamps slide out in a fan. Light grey background.
- [KraiG, ARCHIV stamps](https://x.com/kraigdesigns/status/2096957204201107752): stamps with black-and-white photography and micro-typography (katakana, tiny labels, small text blocks) on a white page with hairline guides; occasional yellow and blue.

Shared threads: stamps live in physical objects you open (book, folder); the page around them is quiet; stamp pictures are real imagery (photos or proper illustration), not type; micro-typography gives a professional layer.

## Object variations

Four variations in `src/lab/objects/` (the start page): one quiet screen whose stamps lead to the sections (About, Experience, Projects, Off hours, Contact); clicking a stamp opens that section in a side panel. Stamps carry black-and-white photos with tiny print text and a halftone; one or two are bright. The photos are stand-ins (Scend's drawn sample bottles) until the owner sends their own.

1. **Stamp book:** a small book with a frosted coloured cover and colour dots; it opens to a bookplate with the intro, stockbook strips, and the stamps fanned out.
2. **Folder:** a folder whose two flaps open outward; stamps stand in a pocket and lift out on hover.
3. **Sticker row:** avara-style row of die-cut stamp stickers with hover labels, light or dark.
4. **Archive sheet:** KraiG-style editorial sheet with guides, tiny type, an index and overlapping photo stamps.

### Research: how stamps are kept

Printed albums (a captioned picture of each stamp, filled in over time), blank and loose-leaf albums, hinges and clear mounts, stockbooks (pages of clear strips), stock and approval cards, glassine envelopes, post-office presentation packs (story card plus strip card in a sleeve), stamp booklets and prestige booklets, souvenir sheets, covers in sleeves, a shoebox or biscuit tin, and tools such as tongs, a magnifier and a perforation gauge. Elsewhere: Japanese goshuinchō seal books and eki stamp rallies. Sources: [Stamp album](https://en.wikipedia.org/wiki/Stamp_album), [Presentation pack](https://en.wikipedia.org/wiki/Presentation_pack), [Goshuin](https://en.wikipedia.org/wiki/Goshuin), [Eki stamp](https://en.wikipedia.org/wiki/Eki_stamp).

### Eight more object variations (all kept alongside the first four)

5. **Presentation pack:** a clear sleeve; the story card (intro and index) and the strip card (five stamps) slide out side by side. Loupe on.
6. **Stock cards:** a deck of cards, one section per card with its stamp in a strip and a short summary; flip through with Next and Previous.
7. **Glassine stack:** a loose pile of frosted envelopes with handwritten labels; picking one slides its stamp out of the top.
8. **Souvenir sheet:** one designed sheet with a huge name and five stamps set in; tearing a stamp off lifts it and leaves a perforated hole.
9. **Pocket wallet:** a stitched wallet whose flap flips up to show the intro, with the five stamps in a strip below.
10. **Biscuit tin:** a round tin labelled "Assorted biscuits"; the lid comes off to show stamps in paper cups ("No biscuits. Sorry.").
11. **Accordion book:** goshuinchō-like book that unfolds sideways; each page has a red seal, a vertical title and a small photo stamp.
12. **Stamp rally:** a card with five empty circles that get a postmark as each section is visited, then a "Complete" stamp.

The loupe (a magnifier over stamps) is a control on Archive sheet, Presentation pack, Stock cards and Souvenir sheet.

## Main direction: the tab folder (2026-11-02)

The stamp book direction is the main one, but the book looked too close to Adi's reference. Instead: a horizontal tab folder, like the classic folder icon but refined. A back panel with a tab, a paper sheet inside, the five photo stamps peeking out between back and front, and a slanted front panel with the name printed on it. Hovering a stamp pulls it further out; clicking opens its section. On touch screens a tap opens the section directly.

Three looks in `src/lab/folder/` (the start page):

1. **Solid:** a pretty version of the icon in one colour (yellow by default) with the name printed on the front.
2. **Frosted:** the front panel is frosted glass, so the stamps' lower halves show through blurred.
3. **Label:** a black or white folder with a white label sticker; the stamps are the only colour.

Controls: colour or tone, front slant, how far stamps peek, how far they lift on hover, and frost.

### Folder decision (2026-11-02)

The owner picked **Frosted**, in sky blue; Solid and Label were removed. The folder now sits nearly closed: the frosted front covers most of the back, and only the stamps' tips peek out over it. Hovering the folder (or tapping it on a phone) opens it slightly: the front tips forward in 3D, the stamps rise a little and the CV sheet shifts. Hovering a stamp then pulls it out further; clicking opens its section.

Controls: shade (sky, pale sky, deep sky), how far it opens, how far stamps peek when closed, stamp lift, frost, and whether the stamps rise or fan out on opening.

### Rebuilt as a real folder (2026-11-02)

The icon-style folder didn't look or behave like a real one, so it was rebuilt as a frosted sky-blue plastic folder in real 3D: a back panel with a proper tab, a plain front panel about 60% of the back's height with score lines along the bottom fold, the CV sheet and the five stamps resting on the fold, and one camera looking slightly down. On hover (or tap) both panels swing apart around the fold into a V: the front tips forward, the back leans back, a shadow deepens inside, the front catches more light, the ground shadow spreads and the stamps rise. Hovering a stamp pulls it out; clicking opens its section. The folder scales up to 1.3× on wide screens and down to fit phones.

Reaction: ugly, because of the boxy 3D shape. A round of folder references followed ([GlassFolder](https://www.framer.com/marketplace/components/animated-glassfolder/), [stacked folders](https://codepen.io/suryanewa/full/emBedxq), [21st.dev folders](https://21st.dev/@urmauur/components/folder-components), [Framer University](https://framer.university/resources/folder-open-up-animation-in-framer)). Learning: the pretty ones are flat, clean shapes where the motion carries the realism. The owner also noticed the horizontal "card peeking out of a folder" is a common component, so it isn't distinctive enough.

## Portrait folder (2026-11-02)

The owner chose a new upright portrait folder in frosted sky blue. Three takes in `src/lab/portrait/` (the start page), all flat shapes with only a slight tilt when opening:

1. **Over the top:** the five stamps fan out over the top edge from behind a lower front; hover tips the front forward and fans them a little more.
2. **Side tabs:** a dossier with a spine on the left ("Personnel file"); the stamps stick out of the right edge like index tabs. Hover swings the cover open a few degrees and slides the stamps out; hovering a stamp slides it out further.
3. **Elastic band:** a closed folder with the stamps tucked under a navy elastic band across the cover; hover opens the cover slightly; hovering a stamp slips it up from under the band.

The horizontal 3D folder is still in the lab at `/lab/folder` for reference.

## Paper folder (2026-11-02)

The owner still didn't like the portrait folder, and asked to leave the frosted plastic look for something more analog: a paper folder, closer to an album, modern rather than old (a hint of retro is fine), and still clearly digital, not styled to look papery. The same three layouts now come in matte card in `src/lab/paper/` (the start page): flat colour with an optional faint grain, small corners, a white typed label with a thin red top rule, mono small print, and on the third take a red-and-white parcel twine instead of the elastic band ("Handle with care").

Controls: card colour (chalk blue, sand, sage, tomato, graphite), grain, how far it opens, stamp lift.

Reaction: it looked like a book (the spine on the left and the big cover), and stamps don't belong in a book. Rebuilt around what makes a folder read as a folder: one sheet folded at the bottom (no side spine), a tab sticking up from the back with a typed label ("Taya — CV"), a noticeably lower front with a half-moon thumb cut, a crease along the bottom, and the stamps standing in the opening over the front's edge. That first pass came out nearly square and read as horizontal again, so it was reshaped to about A4 proportions (260 × 400). Two versions: **Folder**, and **Folder, tied** with red-and-white twine. Controls: card colour (chalk blue, manila, sage, tomato, graphite), tab position, grain, how far it opens, stamp lift.

## Next

The owner reacts to the paper folder. Then: narrow down, remix (for example Quiet with some Terminal), and tweak values with the live controls.
