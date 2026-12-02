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

**Decision (2026-11-09): Showroom is the main version** of the home page folder, and the work continues on it. Still life and After dark were removed from the lab; their code is in git history at `773f9e0`.

Next (2026-11-09): **what's inside the folder.** The owner wants the folder realistic and detailed, and feels the contents under the frosted cover don't look like what a real folder holds. To see them plainly, the lab has a second version, **Inside**: the same folder with the frosted cover and the paper band taken off, showing the coloured card, the white sheet of shapes and the stamps. Both versions will be used to try different contents.

Contents pared back (2026-11-09): the coloured card and the sheet of shapes are gone. The folder now holds only a plain white paper sheet and the three stamps, in both versions. The Card control went with the card.

The CV on the sheet (2026-11-09): the white sheet now carries page 1 of the owner's real CV, word for word, set like the PDF (name, headline, contact lines, Summary, Core expertise, the ANNA Money entry). The owner asked for the exact text, not a placeholder. It's printed at a realistic size for a page this small, to see how it reads under the frost. Controls on both versions: text size, typeface (sans, mono, serif) and page margin.

The orange card is back (2026-11-09), on top of the CV's header area only, with the stamps tucked under it as before. A Card height control sets how much of the page it covers.

Envelope instead of card (2026-11-09): the colour was read as a large envelope with the CV sheet on top, covering nearly all of it. Reaction: wrong, it didn't look like the photo at all, just a coral page with a frame of colour.

A plain coloured page (2026-11-09): the colour was then misread as a plain page with a smaller sheet on its right. Reaction: wrong again; the photo shows an envelope with a flap.

The envelope with its flap (2026-11-09): what the photo shows is a coloured envelope whose straight flap is open a little, with a white paper sheet tucked under the flap. The lab now has that: the envelope fills the sleeve; its flap is on the **left side** (the owner's correction: not the top), hinged at the left edge, and its free edge tips up off the sheet, casting a soft shadow; the CV sheet lies to the right, with its left part tucked under the flap; the stamps lie on the sheet. The CV keeps its layout and scales with the sheet. Controls: envelope colour (coral, teal, slate blue), flap width, how far the flap opens, and sheet size.

The sheet sits in the envelope's bottom-right corner (2026-11-09): its right edge on the envelope's right edge and its bottom edge level with the bottom end of the flap. Reaction: too far, no margin at all, and the sheet too small.

The sheet nearly fills the envelope (2026-11-09): it runs from under the flap almost to the right edge, sits a little above the bottom with a small margin, and leaves a gap at the top so the envelope's colour shows through the thumb cut in the frost. The CV text reflows to the sheet. A "Gap above sheet" control (default 44px) replaces Sheet size. The flap is now 100px wide (was 110px), and its taper scales with its width so it keeps its shape.

A third version, **First draft** (2026-11-09), brings back the very first Showroom for comparison: a coloured card across the top of the sleeve over a white sheet of outlined shapes, with the stamps tucked between them, under the frosted cover. Controls: card colour, frost, how far the cover opens, how far the stamps peek. The versions are now Showroom, Inside and First draft.

The CV is now a complete page (2026-11-09): the owner noticed it was cut off at the bottom of the sheet. It doesn't need to be the real text word for word, since it's only seen through the frost; it needs to look like a real, finished page. It's now condensed from the CV into one page that ends with a proper bottom margin: header, short summary, three rows of expertise, four jobs (ANNA Money with three bullets, the others with one line), education and languages. It fits at the default text size in all three typefaces.

Paper texture on the envelope (2026-11-09): a fine grain with soft mottling was tried on the envelope and flap. Reaction: it didn't look any different, so it was removed.

More blur as the cover opens (2026-11-09): the owner wants the frost to behave like the real thing. As the cover swings away, the gap between it and the contents grows, so the contents should look blurrier. Showroom now adds extra blur while open, fading in with the swing. It's strongest at the cover's free (right) edge and close to none at the hinge, because that's where the gap is widest. A "Blur when open" control (0 to 16px, default 6px) sets the extra blur. First draft is unchanged.

The paper band (2026-11-09): the owner felt it bent too much, as if wrapped round a thick book cover rather than a thin folder. It now reaches only 2px past each edge, with a tight crease and a smaller shadow. It also has a paper tooth now, made of faint fibre streaks and light specks. Controls in Showroom: Band wrap (0 to 8px, default 2px) and Band texture (0 to 1, default 0.2). Reaction to the first texture (default 0.5, dark specks): too prominent, looks dirty; it should be very slight. The specks are now a soft warm grey and the default is much lower.

A handwritten memo (2026-11-09): the owner wants a handwritten note inside, clipped to the envelope flap, later in their own handwriting (they'll write it on paper and send a photo; the ink gets cut out of the paper and laid on the note). For now it's a prototype: a small note lies on the flap near the top, hangs a little past the flap's free edge, and a clip grips it across that edge, so it lifts with the flap. The text is a placeholder ("Hi there! Pick a stamp to look around. T.") in a stand-in handwriting font from macOS (Bradley Hand), in blue ink. Controls in Showroom and Inside: Note (notepad page with a torn top edge, index card, plain slip), Clip (paper clip, binder clip) and Note tilt. Under the frost it shows as a pale slip on the flap.

The memo becomes a sticky note (2026-11-09): the owner removed the clip entirely and asked for a sticky note instead. It's now a square sticky note stuck to the flap: flat along its glued top edge, with the bottom lifting slightly, so its shadow grows towards the bottom. Controls: Sticky note colour (cream, yellow, pink; cream by default, close to the plain slip the owner had picked) and Note tilt. The Note paper and Clip controls are gone. Then (2026-11-09): the owner prefers yellow, now the default, and wanted it lower, towards the middle of the folder. It now starts 130px down, just above the paper band, and a "Note height" control (20 to 270px; it slides under the band past about 130) moves it. The owner then set the note to 100px down with a −10° tilt, now the defaults. First draft keeps its original thick wrap and no texture.

The band text changes (2026-11-09): the owner asked for "Taya Gorbunova" and "Product Engineer" (no full stop after the name) in Showroom. First draft shares the cover, so it changes too. The CV headline and the site's placeholder page now say Product Engineer as well; the CV keeps Senior Frontend Engineer as the past job title at ANNA Money.

The owner set Cover opens to 22° in Showroom, now its default (2026-11-09). First draft keeps 24°.

Reaction (2026-11-09): the band still looked too thick, especially on hover. The soft shadow under it and the dark shaded ends read as a raised slab of card. Now it's paper glued flat: a hairline contact shadow, a light crease at each end, and Band wrap down to 1px by default. First draft keeps its original thick band.

Bug fixed (2026-11-09): with the cursor over a stamp while the folder opened, that stamp jumped above the cover before it was out of the folder. Hovered stamps now only rise above the other stamps.

Band font (2026-11-09): the owner asked to try Geist Mono on the band instead of IBM Plex Mono. Showroom now uses Geist Mono, with a "Band font" control to flip back to IBM Plex Mono. The lab loads both from Google Fonts. First draft keeps IBM Plex Mono. Then the owner asked for more pretty monos close to the original kit photo. Its band lettering looks like Letter Gothic (a typewriter-era sans mono, not free). Out of sixteen free monos compared on the band, three were added: Anonymous Pro (closest to Letter Gothic: narrow, plain, light; now the default), Fragment Mono (clean, Swiss, near Helvetica) and DM Mono (soft and rounded). The owner picked DM Mono, now the default.

Passport photo (2026-11-09): out of a list of small things to add to the folder (postmark, museum ticket, fill-in line on the band, received stamp, passport photo, pressed flower), the owner chose a passport photo. It's 35 × 45 mm at the folder's scale, slid under the flap's free edge above the sticky note, so it lies over the top of the CV and shows through the frost. The portrait is a stand-in until the owner sends their own photo. Controls in Showroom and Inside: Photo height, Photo under flap and Photo tilt. Then the owner sent a selfie and asked for a Polaroid instead. It's now a Polaroid at real scale (88 × 107 mm card with a 79 mm square picture, about 117px wide), with the photo cropped square to hair, face, the blue jacket and the necklace, and a light instant-film look (a touch faded and warm). The flap, the sticky note and the About stamp overlap it. A Photo size control was added. Then the owner sent a finished Polaroid image (their selfie in a textured Polaroid frame) to use instead. It's now that image, trimmed to the card, replacing the CSS frame and film look. On 2026-11-15 the owner sent a new version of it, with the jacket recoloured a light blue, and it replaced the old one.

Smaller stamps (2026-11-09): the owner asked for the stamps a bit smaller. They're now 85% size (77 × 94px instead of 90 × 110px) in Showroom and Inside, with a "Stamp size" control. The stack keeps its right edge and the slight overlap between stamps, and is now centred on the folder top to bottom (it never starts above 44px, so it stays clear of the thumb cut). First draft keeps full-size stamps.

Markers instead of stamps (2026-11-09): the owner feels the postage stamps don't suit the project and asked to try bookmarks or something like them, in several prototypes. Three new versions, each Showroom with different stationery markers for About, Resume and Projects (Showroom keeps its stamps for comparison):

1. **Tabs:** pressboard index dividers filed behind the envelope, like 1/3-cut card dividers, with only their tabs sticking out past the folder's right edge and a vertical label on each. On open they pull out a little, one after another. Controls: colours (manila by default), tab reach, pull on open.
2. **Flags:** translucent Post-it page flags stuck along the CV's right edge, hand-applied at slightly different angles, deeper colour on the free end, labelled by hand. Controls: colours (neon by default), flag reach, lettering (handwritten or typed).
3. **Bookmarks:** slim paper bookmarks tucked behind the envelope at different heights, sticking up out of the top, each with a punched hole, a cotton tassel and a vertical label. On open they rise. Controls: colours (stamp colours by default), bookmark height, rise on open.

Reaction (2026-11-09): Bookmarks is the closest to what the owner wants, but they should sit on the right side like the stamps did, barely visible at first (just the corners peeking) and come out on hover. Reworked: the bookmarks now lie sideways behind the envelope, stacked down the right side and centred on the folder. Closed, only their slightly tilted ends peek 8px past the folder's edge. On hover they slide out 100px one after another, showing the label, the punched hole and the tassel hanging from it. Controls: colours, peeking, slide out. Then the owner asked to remove the tassels; the bookmarks keep their punched hole. Then the owner described film markers with pointed ends, a bit transparent but colourful, and the bookmarks were tried as translucent film with an arrow or notched end. The owner didn't like it, so they're back to paper, and then asked to remove the holes too: now plain paper bookmarks with the label near the end. Then the owner asked for them shorter and straight: they now slide out 65px instead of 100px (73px showing in all), with no tilt. The light sheen on their ends read as a glow, so it's gone: flat paper with a soft shadow. Then the owner asked for the first bookmark to be on the first page: About now lies on the CV (under the Polaroid), so it shows softly through the frost, and all the bookmarks sit on top of the orange envelope: Resume and Projects lie between the envelope and the CV.

Bookmarks is the main version now (2026-11-09): it's first in the lab, with the full Showroom controls (cover, band and contents) plus its bookmark controls. Inside matches it, with the same bookmarks instead of stamps. Order: Bookmarks, Inside, Showroom (stamps), Tabs, Flags, First draft. Then the owner had Showroom, Tabs and Flags removed: the lab is now Bookmarks, Inside and First draft (the original reference, which keeps its stamps).

Tighter bookmarks (2026-11-09): the owner asked for them even shorter, closer together and nearer the top. They now slide out 50px (58px showing in all), start 56px from the folder's top and sit 46px apart (12px gaps instead of 40px). Then even closer and higher: 40px from the top with 6px gaps, just below the thumb cut, which reaches 34px down.

Cast shadow (2026-11-09): the owner asked to remove the shadow under the folder and imagine it lying flat on the surface, lit from the top right, so it casts a soft angled shadow toward the bottom left. Now a tight contact shadow at the edges plus a softer one thrown down and to the left, with "Shadow distance" (22px) and "Shadow softness" (26px) controls in Bookmarks and Inside. The bookmarks' own shadows fall the same way. First draft keeps its original floor shadow. Then the owner asked for a truer shadow, not a blurred offset square, a bit more transparent, and earlier for it softer and longer. It's now a projected shadow: the folder's outline swept down and to the left, so a band along the left and bottom edges with diagonal ends at the corners. It's darkest where it meets the folder and fades out with distance. A fairly crisp near layer plus a longer, blurrier far layer make it soften with distance, like a real penumbra. It's lighter than before (13% and 9% black at the folder's edge) and never darkens the frost. Controls: "Shadow length" (36px) and "Shadow softness" (20px). Then the owner halved the length to 18px and lowered the opacity by a fifth (10.4% and 7.2% black at the folder's edge), then asked for it much fainter: now half that (5.2% and 3.6%), just a hint of shadow. Then more prominent and shorter: 10% and 7% black, 10px long.

Palette without orange (2026-11-15): the owner wants to move away from orange, toward bright, fun colours that aren't neon. A "Palette" control in Bookmarks and Inside now sets the envelope and the three bookmarks together (it replaces the separate Envelope and bookmark Colours controls):

1. **Pool** (default): cobalt envelope; yellow, pink and green bookmarks.
2. **Candy**: bubblegum pink envelope; cobalt, yellow and green bookmarks.
3. **Garden**: grass green envelope; lilac, yellow and pink bookmarks.
4. **Berry**: raspberry envelope; yellow, sky blue and green bookmarks.
5. **Coral**: the earlier scheme, kept for comparison.

First draft keeps its coral card as the original reference.

Then the owner shared a reference palette: Crimson Ink #8B162B, Dusty Rose #F9B6B8, Cosmic Latte #F6F3CF, Neon Pear #C6B63B, Burnt Sienna #F37521 and Arctic Blue #BAD2E8. Burnt Sienna is orange, so it's left out. Two palettes from it, with crimson as the ink on the light colours:

- **Crimson** (now the default): Crimson Ink envelope; Dusty Rose, Neon Pear and Arctic Blue bookmarks.
- **Rose**: Dusty Rose envelope; Crimson Ink, Neon Pear and Arctic Blue bookmarks.
- **Olive**: Neon Pear envelope; Crimson Ink, Dusty Rose and Arctic Blue bookmarks.
- **Arctic**: Arctic Blue envelope; Crimson Ink, Dusty Rose and Neon Pear bookmarks.

Then the owner asked to replace pink with lavender everywhere. Dusty Rose is now a soft lavender (#CFC3EC) in Crimson, Olive and Arctic, and the Rose palette became **Lavender** (soft lavender envelope). In the bright palettes, bubblegum pink became a brighter lavender (#B197FC): Pool's Resume bookmark and Candy's envelope. Garden already had a lilac, so its pink became sky blue. The owner then asked to bring pink back, so all of this is undone: the palettes are as before, with Dusty Rose, the Rose palette and bubblegum pink. The yellow sticky note is now a brighter yellow (#FFE45C, was #FBE98C). The owner then made **Olive** the default palette.

Something more in the folder (2026-11-15): out of a list of small additions (wireframe sketch, washi tape, museum ticket, index card, boarding pass, pressed flower), the owner chose to try a **wireframe sketch**. It's a small graph-paper card lying on the CV's lower right, with a pencil wireframe of a phone screen (image placeholder, text lines, a button, a nav bar) and a blue ballpoint arrow with "tap!" pointing at the button. A slight wobble makes the lines look hand-drawn. Most of it sits below the band, so its lower half shows through the frost; it overhangs the CV's bottom edge a little. Controls in Bookmarks and Inside: Sketch height, Sketch across and Sketch tilt. Reaction: the owner didn't like it, so it's removed.

A tucked item (2026-11-15): the owner wants something horizontal tucked under the flap, lying across the lower part of the CV. Three options, at real size for the folder's scale, switched with a "Tucked item" control:

1. **Museum ticket** (default): cream card stock printed in one dark red ink, "Polytechnic Museum", "Admit one", with a perforated stub and a ticket number.
2. **Boarding pass**: a stub with a blue header, "SVO → DXB" (Moscow to Dubai), seat, gate and time, and a barcode on the end.
3. **Business card**: name, "Product Engineer" and email on white card.

Its left end hides under the flap. Controls in Bookmarks and Inside: Tucked item, Item height, Item under flap and Item tilt. The owner chose the boarding pass, from Vladivostok to Dubai: it now reads "VVO → DXB" and is the default. Then a bit more fun and prominent: a bright cobalt header and route with a small plane between the codes, the city names underneath, and a sunny yellow tear-off stub with the seat and barcode behind a perforation. Then the cobalt became Crimson Ink (#8B162B), from the palette, and the stub became Dusty Rose (#F9B6B8) with the seat and barcode in crimson. The dashed tear line looked blocky at this size, so the ticket and the boarding pass now have a row of tiny round punched holes instead. Then the owner asked to remove the line altogether, so neither has one. The barcode's gradient stripes broke up at this size, so it's now a real barcode: vertical bars of varied widths drawn in SVG.

Fewer controls (2026-11-15): the owner found the panel too busy. Bookmarks and Inside now show only the three choices still open: Palette, Sticky note and Tucked item. Everything else the owner has settled is fixed at its current value (in `SETTLED` in the sleeve's definition), and the unused band fonts are no longer loaded. First draft keeps its own controls. Then the owner asked for position controls: Note height and across, Photo height and across, Item height and across, and Band height (the band wraps the folder, so it only moves up and down). The owner then set them: note 110px down and 24px across, photo 36px down, item 298px down, band 216px down (First draft keeps 222px); now the defaults.

Page background (2026-11-15): the owner wants to try a few colours for the whole page. A "Background" control in Bookmarks and Inside: **Paper** (the current warm light grey, default), **Linen** (warm cream), **Sage** (muted grey-green, with the olive envelope), **Mist** (pale blue-grey, like Arctic Blue), **Blush** (pale pink, like Dusty Rose) and **Charcoal** (near-black). First draft keeps its own. Then more greys and beiges: **Fog** (light cool grey), **Concrete** (mid cool grey), **Pebble** (mid warm grey), **Stone** (deeper warm grey), **Bisque** (lightest cream), **Oat** (soft light beige), **Sand** (mid beige) and **Latte** (deeper beige), plus **Ice**, a very light clear blue. Bisque was then made a little lighter twice: now #FBF8F2 (was #F5EFE5). The owner picked **Bisque** as the default background.

Bigger folder (2026-11-15): the owner asked for the whole folder a bit bigger. The scene had 130px of empty space above and below the folder, which made it shrink to fit short windows; that's trimmed to 80px each, so the folder fits at a larger scale (about 18% bigger on a typical laptop window) and stays centred. On a tall window, where it was already full size, nothing changes.

Bug fixed (2026-11-15): hover felt laggy, as if the trigger zone were wider than the folder. It was: the cast shadow's layer reaches 200px left of and below the folder and was catching the mouse, so the folder opened early and closed late. Shadows now ignore the mouse, so only the folder (and, while open, the bookmarks) count as hovering.

Full version (2026-11-15): Bookmarks is the winner and is being built for the home page. The lab has a new **Folder** page (`/lab/folder`) with every state the folder can be in: Closed, Open, Bookmark hovered, Bookmark focused, Reduced motion and Stress. It looks exactly like Bookmarks with its defaults. What changed underneath:

- The three bookmarks are one list of links in reading order (About, Resume, Projects). Tab reaches them in that order, and keyboard focus opens the folder and draws a dark ring round the bookmark's end.
- A tap on a peeking bookmark opens the folder instead of following the link. A tap on the frost always opens or closes the folder; it can no longer hit About underneath.
- The folder grows with the reader's text size and shrinks to fit narrow screens, down to 320px wide, without sideways scrolling.
- With Reduce motion on, the folder appears without fading in and opens without the swing or slide.
- Each bookmark's end grows with its label, so a longer label still slides fully clear of the folder.
- The pointer cursor over the whole folder is gone, since a mouse click there does nothing.

Reaction to keyboard focus (2026-11-15): the focused bookmark should come out further, like on hover, and the dark ring round it is ugly. Focus now pulls the bookmark out the same 6px as hover. A "Focus" control on `/lab/folder` tries three styles in place of the ring:

1. **Stitched** (default): a dashed line sewn just inside the bookmark's end, in its label colour.
2. **Traced**: a thin crimson line round the end, open where it comes out of the folder.
3. **Underlined**: the label underlined, like a text link.

The owner chose **Underlined** (2026-11-15), as long as it meets accessibility standards. It does: the underline is in the label's colour, at least 5.5:1 against the bookmark, and Windows high-contrast mode still draws a ring. Stitched, Traced and the Focus control are gone.

On the home page (2026-11-16): the owner said to add it to the real app. The home page now shows the folder, rebuilt without React in `src/components/folder/`, and it matches Bookmarks pixel for pixel. Two decisions:

- The bookmarks link to `/about`, `/resume` and `/projects`. Those pages don't exist yet, so they 404 until they're built.
- DM Mono is hosted with the site (two 9 KB files in `src/assets/fonts/`, loaded through Astro's Fonts API), so visitors' browsers never contact Google Fonts.

A review then caught one more case: on a touchscreen laptop, a second tap couldn't close the folder, because Chrome keeps the hover after a tap. Hover now stops counting after a touch, until the mouse moves again.

Centred folder (2026-11-16): the closed folder sat 40px left of centre, because the scene keeps room on the right for the bookmarks to slide into. The owner asked to centre it. On windows at least 520px wide, the scene now has the same room on both sides, so the closed folder is centred and the open bookmarks reach to the right. Narrower screens keep the lab's layout, so the folder doesn't shrink on phones.

Footer links (2026-11-16): the owner asked for two small links, LinkedIn and GitHub, at the bottom centre of the page. They're in DM Mono at the size of "Product Engineer", in the same muted grey, and turn dark and underlined on hover. Keyboard focus is underlined, matching the bookmarks. The folder is now centred in the space above them.

Motion comparison (2026-11-16): an animation review found that the bookmarks' hover and focus nudge and the whole close reuse the 520ms open spring, so the close bounces and the nudge is slow. `/lab/motion` showed the current folder next to the proposal (same open; 200ms close without the bounce; a 160ms nudge with no delay; instant on keyboard focus), with Open both, Close both and a slow-motion control. The owner prefers the current motion, so the home page keeps the lab's timing, and the comparison page is removed.

Review fixes (2026-11-16): a code review found that the folder no longer shrank to fit short windows as it did in the lab (on a landscape phone it was cut off until you scrolled). It now fits both the width and the height of the space above the footer. On a touchscreen laptop, a folder opened by a tap now hands over to the mouse: once the mouse moves over it, hover opens and closes it as usual.

Lab cleanup (2026-11-16): with the folder on the home page, the owner had the Sleeve and Folder explorations removed. The lab is empty until the next exploration. The Sleeve code is in git history at `86b47f5`.

### Opening a page (2026-11-30)

The owner's idea: clicking a bookmark moves the folder to the left part of the screen, and a white page with the content comes out of the folder and takes the right part. The animation must use view transitions. Being discussed before prototyping.

- **End state:** the owner chose **Sheet**, a loose white paper with margins next to the folder, over Panel (white from edge to edge) and Tucked (the paper's left edge stays inside the folder).
- **Folder on the left:** the owner chose **Labelled**: the cover closes but all three bookmarks stay out with their labels, the current one furthest; hover opens the cover. Not chosen: Open (the cover stays open) and Quiet (only the current bookmark stays out).
- **Motions to prototype:** the owner agreed to three. **Pulled** (the bookmark drags the paper out, then slips back), **Sleeve** (the folder slides left off the paper) and **Page turn** (the paper swings open from the folder's right edge).

Prototype (`/lab/open-page`): first the three motions, now only Sleeve, on the site's real folder, with real view transitions inside one page. The site itself will use transitions between pages. Controls: the three durations, page width and text size. Page text is placeholder.

Reaction: a control first offered the paper from above the folder's contents or from behind the whole folder. Both were bad. The paper is **inside the folder, behind all its contents**: it sits on the yellow envelope, under the CV, photo, pass, flap and bookmarks, and starts hidden behind the CV. The control is gone. For this, the folder's shadows, back and envelope now share one wrapper in `folder.astro`, so they can be their own layer in the transition.

**Sleeve is the winner**; Pulled and Page turn are removed. The paper's shape took two tries. First it followed the window and came out nearly square. Then it was A4, but text stretched it in narrow windows (up to 1:2.6). The owner doesn't want exact A4, but a shape like the folder's. So it took the **folder's proportions** (280:380), and starts almost exactly the CV's size inside the folder.

Reaction: closer to the right edge, and wider. The landed paper now sits **24px from the right edge and is half the window wide** (480px or 56% of a narrow window, whichever is smaller, if that's wider). It's as tall as the window allows, but never taller than the folder's proportions. So on a typical laptop it's wider than the folder's shape. Inside the folder it still has the folder's shape; the extra width opens as it grows.

Reaction: the animation should be fast, around 300 to 400ms, and felt abrupt at that speed. The old curve crossed up to 16% of the way in one frame and ran the folder and the paper one after the other. Now both move together for **380ms** (the paper starts 20ms later) on a softer curve that never crosses more than 10% per frame. Not yet judged by the owner.

Clicks (the owner's decision): clicking outside the folder and the paper closes the page, and clicking the folder itself opens the first bookmark, About. Built so that clicking the folder goes to About even when another page is open; the gaps between bookmarks do nothing; and a text selection dragged off the paper doesn't close it. The pointer cursor is back over the folder, because a click there now does something.

Reaction: not realistic, because the paper grew out of the folder; it should slide out. Three versions that changed the folder's or the paper's size (Closer, Life size, Slot) were rejected and removed: **the folder stays as it is, and the sheet starts small and then grows**. Now the sheet slides out at the CV's size and only starts to grow once it has left the folder; closing shrinks it first, then slides it in. Opening and closing each take 400ms. Closing now retraces the opening's exact path backwards, with the chosen curve.

Reaction: closing seemed longer than opening. The folder and sheet took the same time, but the bookmarks used their 520ms hover motion and stopped about 120ms later. On closing they now slide in over the same 400ms, without delays or bounce; hover is unchanged.

Reaction: in some windows the text was cut while sliding, because the page slid out in the folder's narrower shape and landed wider. The page now has a **fixed 1:1.3 shape** (248:322, the CV's), so it only changes size and nothing is hidden. It's as tall as the window allows, and never wider than before (half the window, or 480px or 56% in narrow windows). It's still 24px from the right edge. Closing with the synced bookmarks is confirmed.

Reaction: too narrow. Four wider shapes were compared: Runs off (1:1.3 and larger, going below the window), **Squarer** (a fixed 1:1.06, always fully visible), Wide margin (slides out upright, then opens up wider) and Blank first (the text fades in as it lands). **Squarer is the winner**; the others are removed. It's 56% of the window wide where the height allows (802 × 850 at 1440 × 900), with 15px text.

While any part of the sheet is inside the folder, it's **exactly as tall as the CV and lined up with its top and bottom** (304 × 322 at full folder size). It shows only past the CV's right edge and starts to grow only once it's fully out; closing does the reverse. The owner rejected a sheet smaller or larger than the CV, growth before it's out, and anything showing under the frost next to the CV. The "Grows once out by" and "Size in folder" controls are gone.

Reaction: no scaling on desktop; the page should always be full height. The folder now **never shrinks to make room for the page** (only windows under about 590px tall still shrink it, on home and open alike). The page is **always the full height of the window** minus 24px at the top and bottom, whatever its width. The width is whatever fits beside the folder: at most 56% of the window ("Page width") and never wider than Squarer's shape, so narrower windows get a more upright page. The folder with its bookmarks is centred in the space left of the page. Windows under 880px can't fit both at full size, so they use Pull up (below).

Bookmarks while a page is open: the owner found "Projects" cut off by the closed cover, and hovering janky. Every bookmark is now **12px longer** ("Bookmarks longer by"), so all labels clear the folder, and the active one is another 12px longer and never changes on hover. Hovering another one moves only that one, by 6px in 200ms, with no delay or bounce. Switching swaps the active length at once. The home page's hover is unchanged. The cause: the hover length replaced the active one's extra length, so it shrank on hover and grew back when the mouse moved to another bookmark.

The cover opens **only when no page is open** (the owner's decision, replacing "hover opens the cover" above). While a page is open it stays closed on hover and keyboard focus; the bookmarks still respond. A click in the small gaps between the bookmarks still does nothing.

Footer links (the owner's choice): they **follow the folder**. When a page opens they slide left with it and stay at the bottom of the window, centred under the folder; switching doesn't move them, and clicking one doesn't close the page. Not chosen: fading out, or moving onto the paper.

Durations (agreed): **opening 400ms, closing 300ms, switching 320ms**, each with its own control. Opening has two steps that need to be seen, closing can be about 75% of it, and switching is one slide that may happen several times in a row.

**Switching pages is a stack** (the owner's idea, confirmed after trying it): the pages lie in a pile on the right in bookmark order, About on top. Going to a later bookmark slides the visible page off the screen to the right and shows the next one underneath; going to an earlier one slides that page back in from the right. Only the two pages move: skipped pages aren't shown, and the order comes from the bookmarks, not from what was visited. The folder isn't part of this transition, so its cover stays as it is and clicks on it work during the motion.

Long text (the owner's choice): it **scrolls inside the paper**, which keeps its size and place. A soft 64px fade shows at the top or bottom edge wherever there's more text; a page that fits has none. Not chosen: a longer paper that scrolls past the bottom of the window.

Phones (the owner's choice): **Pull up**. The folder slides down until only its top edge shows, the sheet slides up out of it and grows to fill the screen, and the bookmarks are tabs along the bottom. Not chosen: Side tabs (the folder slides off to the left, sideways labels on the edge) and Full page (the sheet covers everything, with a small folder button). Prototyped in the lab below 880px wide (first 640px): the sheet is as wide as the CV until it's fully out of the folder's top edge, and shows only above that edge. On the phone's home the bookmarks sit along the folder's top edge as 44px tabs with 11px labels, so one tap opens a page; this replaces the side bookmarks on phones and waits for the owner's OK. Tapping the folder's edge closes the page; the footer links go down with the folder. Switching is the same stack. Reaction: the page grew late and abruptly. Its top edge slowed, waited and then rushed. Now the top edge glides up in one curve, so the page is out sooner and grows over a longer part with a gentle start and end (440ms). Closing shrinks gently while the folder rises in one curve (360ms). Larger screens keep their motion. The tabs end exactly at the yellow paper's edge, so there's no gap in the thumb cut, also when a tab is lifted. The owner asked for shorter tabs and confirmed **36px** instead of 44px (58px instead of 70px on iPads), while the tappable area stays 44px and 70px. The owner confirmed the smoother motion and the gap fix, and asked for the same on iPads. **iPads held upright use Pull up too**, with the folder and tabs at 1.6× and a page of at most 640px. It applies by shape (portrait, up to 1032px wide and at least 850px tall), so a tall, narrow desktop window gets it as well. iPads held sideways keep the desktop layout (confirmed). To do in the full version: a taller tap area for the 34px bookmarks on touch screens.

What the prototype showed:

- The frost survives a view transition only if the cover's frost, extra blur and name band are each captured as their own layer, both blurs are repeated on their layers, and the page background is left out of the transition. With the cover as one layer, its contents flickered on click.
- Those parts may have a transition name only while moving. At rest the name switches the frost off.

Tested on real Astro pages (2026-11-30, a throwaway copy, not in the repo): opening, closing and the stack work between `/`, `/about`, `/resume` and `/projects` with Astro's `ClientRouter`, including the back and forward buttons, direct links, the keyboard and fast second clicks. Passed in Chrome, Firefox 157, WebKit 27.2 and the Mac's own Safari engine (macOS 26.5.1). Without view transitions the pages still change, without motion; the links work without JavaScript too. Not tested: the Safari app itself, a real iPhone or Android phone, and how the frost looks in Firefox.

To build in:

- Use a custom swap that keeps the folder in place and replaces only the sheet. With `transition:persist`, Astro moves the folder, which replays its first fade-in and cancels the bookmarks' slide.
- Don't set `transition:animate` on `<html>`. It gives the whole page a transition name, which blocks clicks during the motion.
- Read whether the cover is open in `astro:after-preparation`. By `astro:before-swap` the browser has already dropped the hover.
- Give each layer its start position in a style rule during the swap. Without it, Firefox's first frame can be at the end position.
- Switch off `backdrop-filter` on the frost elements themselves while moving. Safari otherwise applies the frost twice, which flickers. The folder's inner edges stay slightly softer in Safari during the motion.
- Skip the motion with Reduce motion on. The script-run animations ignore that setting by themselves.

How to build it (the owner chose the simple version after trying it next to the layered one, which is removed): the folder never changes size, so it isn't captured. The folder and footer stay live and move with a CSS transition; the view transition holds only two layers, the sheet and the bookmark ends. The sheet's motion is CSS keyframes, and a short script (`path.ts`) sets the values it needs: where the sheet starts, how small it is, what's hidden and when it's fully out, read from the folder's own transition. The stack and Pull up use the same ones. This needs no wrapper in `folder.astro` and no frost fixes. The sheet appears at the folder's right edge, not at the CV's edge 12px earlier under the frost (changed on the real site, see below). The active bookmark is marked with `aria-current`. The folder, sheet and bookmarks run on the same clock in Chrome, Firefox 157, WebKit 27.2 and the Mac's own Safari engine (wrong for Safari, see "Safari" below).

Of the notes above, these still hold for the full version: the custom swap, no `transition:animate` on `<html>`, and Reduce motion (now one CSS rule).

Full version in the lab (2026-11-30): `/lab/open-page` has every state: Closed, About, Resume, Projects, Keyboard focus, Long text, Reduced motion, No transitions and Stress. New since the prototype:

- **Esc** closes the page. If you were in the sheet, focus returns to its bookmark, and the cover opens to show it; otherwise it stays where it was. A "Back to the folder" button appears at the top of the sheet only on keyboard focus.
- **Reduce motion**, or a browser without view transitions: the page opens, switches and closes at once.
- **Text size:** everything is in `rem`, so the sheet, folder and tabs grow with the reader's setting, and the switch to Pull up follows it too (55em).
- **Touch:** the side bookmarks take taps over 40px (34px before; they sit 40px apart).
- **Mouse in Pull up:** a hovered tab lifts half as much as the active one.
- **Interrupting:** quick clicks, Esc or Replay during a move always end on the last thing asked for, with the folder, bookmarks and footer in step.
- **Pull up:** the footer links, hidden below the window while a page is open, can't get keyboard focus.
- **Windows high contrast:** the sheet has a border and the focused bookmark a ring.

On the real site (2026-11-30): the owner asked for the real version. `/about`, `/resume` and `/projects` are real pages, with the same look and motion as the lab. The exploration is removed.

- **Layout:** small screens are the base (Pull up), wide windows add the side-by-side layout. The rules live in `src/layouts/site.astro` and in the folder component, so nothing overrides the folder from outside.
- **Motion:** `src/page-transition/` holds the custom swap, the sheet's path, the clicks and the keyframes.
- **Folder:** a tap or click on it opens About, so the old "first tap opens the cover" on touch screens is gone. The bookmark ends under the frost during the motion are real elements now, in the bookmarks' own colours.
- **Pull up:** a mouse or keyboard focus on a tab lifts it half as much as the active one, on the home page too.
- **Double-click:** it counts as one click everywhere, so it neither cuts the motion short nor hits what moved under the pointer.
- **Inside the folder:** on the site the owner noticed that the sheet seemed to go behind the folder, because the strip next to the CV stayed yellow in front of it. Now a plain white paper inside the folder, under the CV, moves with the sheet and is cut at the folder's edge, so the sheet visibly passes under the frost. It shows only while the sheet passes. On phones the sheet now starts level with the CV, 44px lower than before. The owner confirmed closing looks right.
- **Phones' top edge:** the folder's top edge jumped when a page opened and closed (the owner, 2026-12-01). The bookmarks' ends now stay behind the cover during the motion, as on desktop.
- **Safari:** on the owner's iPhone the bookmarks and the sheet also came apart from the folder while it moved (seen in the recording, 2026-12-01). The owner compared a main-thread fix with a graphics-side one and chose **graphics-side**: the sheet, bookmarks and links ride with the folder on one shared move. The look and timings are the same, and it still uses view transitions. Not yet confirmed on the iPhone.
- **Frost:** the folder's edge was crisp while it faded in and then turned soft (the owner, 2026-12-01). Desktop Chrome showed it crisp all the time. The owner chose **Soft** in every browser, not Crisp; the fade stays.
- **Text:** the pages have only their titles for now (the owner's request).

### Resume page (2026-12-01)

The owner asked to prototype their CV on the `/resume` page. The lab shows the real site in a frame and puts each version on the real Resume sheet, so the folder, motion and phone layout are real. The text is the CV's own; the phone number is left out, because the page is public.

First round: **Quiet** (one calm column, dates in the margin), **Index** (one line per job that opens in place) and **Poster** (very large company names in crimson). Reaction: none of them, and the margins around the text are huge. All three are removed.

Second round, starting small: no text, only the title. The title isn't a text heading any more but the bookmark that opened the page, in the Resume bookmark's colours, shape and lettering. The margins are 36px instead of about 96px (21px on phones). Three placements:

1. **Slid in:** the bookmark comes in from the sheet's left edge, as if it continued from the folder.
2. **Laid on:** the whole bookmark lies inside the margins.
3. **Hung:** it hangs from the sheet's top edge, like the phone tabs turned over.

Reaction: **Slid in** (the owner said "slid on"), but higher and smaller. Laid on and Hung are removed. It's now 1.2x the folder's bookmark (was 1.7x), 116px long (was 176px) and 16px from the top (was 36px, or 21px on phones). Controls: Size, Length, From top. The owner then set them: 1.4x, 120px long, 24px from the top; now the defaults.

Decision: every page gets this bookmark in place of its text heading, with the page's own title and colours: About, Projects and the pages added later.

Name and role (2026-12-01): the owner asked for "Taya Gorbunova, Product Engineer" at the top of the sheet, as on the folder's cover. Same type, sizes and colours as the cover. The bookmark's values are now fixed. Tried below the bookmark, beside it, right, and on a paper band like the cover's. The owner chose **below**; it's now fixed, 28px under the bookmark.

Location (2026-12-01): the owner asked for a cute location icon after the name and role, with "Dubai, UAE · Open to remote roles worldwide, on-site in the UAE, or relocation". The pin is in the bookmark's pink and crimson. Pins drawn: heart, smile and dot. Then the owner asked for a Burj Khalifa instead: a small tower of rounded tubes of different heights with a spire, standing on the first line of text. Then the owner supplied their own line drawing of the Burj Khalifa (`building.svg`), which replaces all of these; its source and licence still need checking before it ships. Then the owner asked to try another drawing, of the Burj Al Arab (`fi_13158221`), in crimson, and then a simpler, bolder Burj Al Arab (`fi_15687390`), which replaces both. Its licence needs the same check. Then the owner sent the Palm Jumeirah (`fi_3850462`, same licence check), now shown by default, with the Burj Al Arab to compare. The owner likes that the palm resembles a location icon and still feels like Dubai, but its thin lines blur at 26px, so they asked for a redraw for small sizes. Two, drawn from scratch with three pairs of thick leaves: **crescent** (default, the island's open ring with the trunk coming out at the bottom) and **pin** (a location pin with the palm inside, its trunk running to the tip). Reaction: the pin is kind of fine, but it looks like a branch, not a palm; it should keep more of the original's feel. Both are removed, and so is the Burj Al Arab. Three new ones, with the original's drooping leaves, domed crown and thick, flared trunk: **island** (the ring and rounded leaves, closest to the original), **full island** (the ring with full, pointed leaves) and **pin** (default; a location pin with the full palm). Reaction: back to the simpler Burj Al Arab, but with slightly thinner lines. It is redrawn from strokes in the same shape, with 1.7px lines (2.4px before); the palms are removed. The owner then set the lines to 1.8px and asked to compare two alignments with the text. Then the owner asked for the original thick icon inside a container, which replaces the redraw. The container is centred on the first line of text. Reaction: try the square with an outline, and slightly thinner icon lines. It now uses the stroke redraw with 1.4px lines (1.8px before, at this size). The container is now fixed: a 32px square with a crimson outline. The text stays at 16px, 24px under the role.

Summary (2026-12-01): the owner wrote a summary for below the location line. It's 17px, at most 560px wide, 28px below. Controls: Summary (text size), Width.

Optical centring (2026-12-01): the owner said the icon doesn't look centred in its box. Its outline was, but its ink sits 0.7px left of the centre and 2.1px low, because the spire is thin and the base heavy. It now moves 0.7px right and 1px up; the full 2.1px crowds the spire. The 1.4px lines are fixed. Then the owner asked for a tiny bit smaller box: 30px, with the icon still 20px. Controls: Box size, Icon size, Icon right, Icon up, Summary (text size); the summary's width is fixed at 560px. The owner then set them: box 32px, icon 21px, 0.7px right, 0.6px up, summary 16px; now the defaults. The gap between the box and the text is 8px (was 10.4px).

Links (2026-12-01): the owner asked for their email, LinkedIn, GitHub and a PDF download of the CV, between the location and the summary. The download does nothing yet. LinkedIn and GitHub use the folder's links and icons. The icon and summary values are now fixed. Tried text, icons with text, boxes like the location's and buttons, on a row of their own.

Reaction: the links take too much space and should be more subtle; LinkedIn and GitHub become icons only. Four placements, all small and grey, turning crimson on hover:

1. **Quiet line:** one small line under the location.
2. **Role line:** on the same line as "Product Engineer".
3. **Corner:** four icons in the sheet's top right corner, level with the bookmark.
4. **Right side:** right-aligned next to the name, the email above and the rest below it; under the role on phones.

Decision: **Corner**. The other three are removed. Controls: Colour (grey, crimson, black; default grey), Icon size (16px), Apart (16px). The owner then set them: black, 17px, 14px apart; now the defaults. They are now fixed.

Icon box, again (2026-12-01): the owner asked to remove the outline and fill the box with pink instead. Tried the bookmark's pink and a paler one; the owner chose the **paler pink**.

Location moved (2026-12-01): the owner asked to move it to the right of "Product Engineer", on two lines: "Dubai, UAE" with the icon, then "Open to remote roles worldwide, on-site in the UAE, or relocation". Two readings of that:

1. **Right block:** both lines right-aligned at the sheet's margin, level with the name and the role.
2. **Role line:** "Dubai, UAE" with the icon continues the "Product Engineer" line; the rest is on the next line.

Decision: **Right block**; Role line is removed. In narrower windows and on phones the location is under "Product Engineer". Controls: Location (16px), Second line (grey, the default, or black).

Work experience (2026-12-01): the owner asked to add it, starting with just the title. It reads "Work experience". Tried plain (near-black), **label** (small crimson capitals, like the lettering on the bookmark), ruled (a thin line to the right margin) and a smaller bookmark. The owner chose **label**; the others are removed. It's fixed at 14px, 44px below the summary.

ANNA Money's heading (2026-12-01): the owner asked to place the company, role, dates and description from the CV, without the bullets yet. Four layouts:

1. **Split:** company and role on the left, dates on the right, description below, as in the CV.
2. **Stacked:** company, role, then the dates and description on one quiet line.
3. **Margin:** dates in a column on the left.
4. **Sentence:** "Senior Frontend Engineer at ANNA Money", with the rest on a quiet line below.

Decision: **Split**; the others are removed. "ANNA Money" links to https://anna.money/. It isn't important information, so it looks like plain text and only turns crimson on hover, without an underline. The dates end at the sheet's margin, in line with the corner icons and the location (the owner's choice over the summary's edge). Controls: Text size (17px), Title gap (16px).

Other jobs (2026-12-01): the owner asked to add the rest of the jobs from the CV, headings only. Citymobil, Polytechnic Museum and Big Museum have their place and dates; WB-Tech and SKB Kontur, which the CV puts together under "Earlier", are one heading; the owner added their place, Yekaterinburg. Then the owner asked to combine Polytechnic Museum and Big Museum the same way: one heading, Oct 2018 – Jul 2021 (the CV has Jun 2020 – Jul 2021 and Oct 2018 – May 2020). Company links, checked 2026-12-01: ANNA Money (anna.money), Polytechnic Museum (polymus.ru, Russian only), WB-Tech (wbtech.pro, confirmed by the owner) and SKB Kontur (kontur.ru). Not linked: Citymobil, whose city-mobil.ru answers "Forbidden", and Big Museum, whose old address bm.digital now belongs to an unrelated agency with a casino section. Control: Jobs apart (24px).

ANNA Money's text (2026-12-01): the owner asked for the intro and the six bullets, word for word from the CV. They have the summary's size and width, with crimson bullet marks. The location, headings and their gaps are now fixed. Tried dots, dashes and none; the owner chose **dashes**. The other jobs then got their bullets from the CV. The CV has no bullets for WB-Tech and SKB Kontur, so the words in brackets there became one short bullet each. Controls: Text size (16px), Width (560px), Between (8px), Jobs apart (24px).

Education (2026-12-01): the owner asked to add it. It has the same title style and heading as the jobs: Far Eastern Federal University, B.A. in Translation & Interpreting, Vladivostok, 2013 – 2017. Control: Sections (44px, the gap above each section).

Separator (2026-12-01): the owner asked to replace the dot between company and role. Tried a gap (only the bold company sets them apart), a comma, a slash and a bar; the owner chose the **bar**, as in the CV. On phones the role goes on its own line, without the bar. The text width is fixed at 560px.

Languages (2026-12-01): the owner asked to add them, with the CV's words: English (full professional proficiency), Russian (native), French (limited working proficiency). Three layouts were tried (a bar, the level on the right, one line). Then the owner asked to remove the section.

Core expertise (2026-12-01): to go before Work experience, but with only the most important points, not the CV's table, displayed elegantly; the owner isn't sure how. Four ways, with skills from the CV (Sentence adds its own linking words):

1. **Columns:** four short columns (Frontend, Design systems, Platforms, Tooling).
2. **Sentence:** one grey sentence with the key words in black.
3. **Chips:** eight pale pink tags, in the icon box's colour.
4. **Headline:** the same eight in larger type, with crimson slashes.

Left out: JavaScript, HTML, CSS, Redux, Webpack, Jest, Sentry, React Testing Library, and the Leadership row, which ANNA Money already covers. The job text is fixed at 16px, 8px between bullets, 24px between jobs and 44px above each section.

Then the owner suggested icons where they fit, and tags for the rest: **Icons and tags**, now the first version. Icons: React, TypeScript, Next.js, MobX, Zustand and Astro (Zustand and Astro aren't in the CV). Tags: the other six. Five logos are Simple Icons 16.39.0 (CC0; the names and logos stay their owners' trademarks); Zustand's own logo is too detailed at this size, so its icon is a drawn bear head. Controls were Text size, Icon colour (black, crimson, brand), Names, Tags and Title.

What I focus on (2026-12-01): the owner asked to remove Core expertise and try this instead, after the summary and before Work experience: four points with a title and one line each (Complex product workflows, Design systems, Frontend platforms, Engineering standards and AI), in the owner's words. Their note describes a 2 by 2 grid of short cards; they aren't sure about the layout. Four versions:

1. **Grid:** 2 by 2, without boxes.
2. **Cards:** 2 by 2, in boxes (Card: pink, outline, grey).
3. **Rows:** the title on the left, the text on the right.
4. **Text:** one list, each title running into its text.

Then the owner asked to keep the title "Core expertise", and chose **Text**; the others are removed. The text is near-black, like the sheet's other paragraphs (the owner's choice over grey). It's fixed at 16px, 8px apart.

Job tags (2026-12-01): instead of building the full version, the owner asked for tags with the technology used in every job. They come from the CV's text for that job only: ANNA Money (React, TypeScript, MobX, React Aria, Storybook), Citymobil (React, TypeScript, MobX, Jest), the museums (React, TypeScript, Redux, Ant Design, REST APIs, Jest, Enzyme), WB-Tech and SKB Kontur (AngularJS, Leaflet, React, TypeScript). The owner chose **under the heading** over after the bullets, and asked for icons too. Eight logos are Simple Icons 16.39.0 (CC0) and AngularJS is Devicon (MIT, so keep its notice if it ships); REST APIs and Enzyme have no logo and stay text only. The jobs are 32px apart (was 24px). The owner first asked for a crimson outline with brand icons, then changed their mind before review and chose the **subtle version: crimson icons on pale pink, no outline**, perhaps even paler than the location icon's box (45% rose). The other styles and the brand colours are gone. The owner kept **25% pink**, then found the tags too small and thin: text is 14px (first 15px) at weight 500, icons 16px (first 17px), and the thin logos (React, Redux, Jest, and MobX's cut-out letters) get 0.6px of extra line. The solid logos are unchanged. React Aria now has its own mark from react-aria.adobe.com (Adobe's trademark). Then they asked for more padding above and below, because the square icons looked squeezed: 5.5px (was about 3px). The gap above and below the tags is 14px (was 12px), later 16px above and 14px below (see Gaps). Then the owner cut the tags: no Jest for Citymobil; no REST APIs, Jest or Enzyme for the museums; Leaflet last for WB-Tech and SKB Kontur. Every remaining tag has a logo. Controls: Tag text, Padding, Icon size, Icon lines, Gap above.

Gaps (2026-12-01): the owner asked to see every gap. Each kind repeats exactly; three spots looked uneven, measured from letters to letters, and were evened out: bookmark to name and role to summary (both about 35px to the eye; 28px and 22px set), above and below the tags (both about 21.5px; 16px and 14px set), and the summary's line height (1.5, was 1.55).

Wording (2026-12-01): the owner had the text checked with the humanizer skill. Vague or inflated words are gone from Core expertise and ANNA Money. The summary stays as the owner wrote it: a suggested rewrite changed its meaning. Any edit there may only smooth the wording. A smoother last sentence was declined too.

Independent work (2026-12-01): "Self-employed | Product Engineer" (first "Independent", which reads like a company name), Sep 2026 – Present, is the first entry in Work experience. Settled wording: own products end to end, from design through frontend and backend to deployment (the owner kept "deployment", knowing Scend has no host yet); Scend with the stamps and the wear log, marked "(work in progress, link coming later)"; freelance work as its own bullet without details. No "This website" bullet. The technology is only in the tags: Next.js, NestJS, PostgreSQL, Astro, TypeScript. The other wordings and the Wording and Icon lines controls are gone (icon lines stay 0.6px).

Text width (2026-12-01): the owner asked why the text stops before the right margin (560px, about 80 characters a line; the full width is 730px at 1440px wide). After trying a slider, they chose **640px** (about 92 characters a line) for the summary, Core expertise and the job text. Hyphenated words stay whole when a line breaks; they keep normal hyphens, so copying and searching work.

PDF (2026-12-01): the owner asked for a PDF of the sheet for the download icon, to see first. A4, two pages, from the same components and text as the sheet at 86% size, with the text as wide as the page. No bookmark (the owner said it isn't needed there): the page starts with the name, and the contacts are written out in one line under it (email, LinkedIn, GitHub; no phone number). It uses fixed-weight copies of Afacad (400, 500, 600), because Chrome turns the variable font into Type 3 shapes whose text can't be copied correctly. The owner approved it without the bookmark, and the download icon now saves it. The owner prints it again after a change to the resume.

Real page (2026-12-01): the owner approved building it (`docs/plans/2026-12-01-resume-page.md`). The bookmark title and the smaller margins are on every page. The owner kept the current Burj Al Arab icon and has a licence for it. The folder's CV gets much less text in larger letters, so it's noticeable under the frost: the owner chose **Noticeable** (10.5px) over Hint (8px) and Strong (13px). Full lines run through the parts the photo and the pass leave visible. The owner approved the real page, and the lab pages (`/lab/resume`, `/lab/resume-pdf`, `/lab/folder-cv`) are removed.

Open: the folder says "Product Engineer", the CV says "Senior Frontend Engineer".

Reactions: none yet.

WB-Tech's city (2026-12-02): the owner worked there in St. Petersburg, so the first jobs now say "St. Petersburg and Yekaterinburg, Russia", in the order of the two companies, on the page and in the PDF.

### About page (brainstorm, 2026-12-02)

Reactions: a whimsical tone and the "translation to code" angle are out; the owner called the angle basic AI stuff. They want a short biography, an interactive map of where they lived, and a section on who they are as a colleague. The map's details and stops are in `docs/ideas.md`. Open: the wording of the last section, and whether to include Instagram and the cats.

Two bookmarks (2026-12-02): the first version has no Projects page, so its bookmark is removed, and About takes its blue. Resume takes the crimson and cream About had, on the folder and at the top of its page; the icons and tags inside the page keep their crimson and pale rose.

First prototypes (`/lab/about`, 2026-12-02): the real About page in a frame, with a short biography, a full-width detailed map and "How I work" (placeholder text). **Dots** (dotted land), **Cutout** (olive land, blue sea, location pins) and **Route** (outline with a line joining the stops).

Reaction: the owner didn't like any of these maps. The map should be **much smaller and schematic**. All three were removed.

Schematic maps (2026-12-02): each pin opens a small pop-up with years, role and workplace; on phones it sits under the map.

1. **Island:** Eurasia as one simple rounded shape, with small crimson dots. From Natural Earth's 50m land (public domain), heavily simplified, without borders; Batumi and Tbilisi are moved slightly apart. Controls: map width, shape, rounding, filled or outline, colour, pin size.
2. **Metro:** no land, only the cities on straight and diagonal lines in the order of the moves, coloured by role. Controls: map width, line width, stop size, colours, city names.
3. **Tiles:** the land as a grid of small squares, with each city a crimson square. Controls: map width, columns, gap, rounding, colour.

4. **Globe** (the owner asked to try an animated globe): small, simplified land drawn on a canvas, no library. The owner's idea for the motion: a loop that starts at Amursk, where they were born, and goes stop by stop to Dubai, then again. It pauses under the pointer and can be dragged; hovering a pin shows its pop-up, a click turns to it. With reduced motion it stays at Dubai.

Amursk is a stop on all four.

Reaction to the first Globe (2026-12-02): not quite. It should have the lines globes have (meridians and parallels), so it reads as a ball. The title "Where I've lived" goes, and the globe is centred on the sheet.

Lit 3D globe (2026-12-02): "clearly 3D" was misread as real 3D, with shading, raised land and a leaning axis. Reaction: too much. The owner liked the flat, schematic globe and only wanted the lines as a hint of its shape. The 3D look was removed, and the flat globe now has thin white lines. The owner then asked for very pale lines (strength 20%, was 60%).

Tilt (2026-12-02): the globe tipped towards each city, which showed the pole. Reaction: too tilted. It now keeps one tilt (20°) and only turns sideways, so the cities sit above the middle. The pop-up is always beside the globe.

Globe defaults, kept for now (2026-12-02): size 300px, tilt 32°, white lines every 20° at 15% strength and 1px, turn time 0.6s, time at a stop 1.5s, olive land, blue sea, pin size 9px.

**Decision (2026-12-02): the Globe is the one to keep.** Island, Metro and Tiles were removed from the lab.

Pop-up (2026-12-02): the owner asked to remove everything but the town name for now, and to include the region (Far East, Siberia and so on) and the country. The years, roles and workplaces are gone; the timeline is in `docs/ideas.md`. Moscow, Tbilisi and Dubai have no region.

Pins (2026-12-02): the owner doesn't like how the pins look, and wants the pop-up on the globe, right beside its pin: subtle but interesting. First round: **Callout** (a tiny dot and a thin line that draws out to the name), **Frost** (the dot opens into a frosted pill) and **Flag** (a pole with a flag in the bookmarks' style).

Reaction: the owner likes that Flag looks like the bookmarks, but not a flag growing out on a pole. Flag was removed. Second round, the bookmark attached in other ways: **Tuck** (slides out from behind the dot), **Loose** (lies next to the dot, slightly tilted) and **Point** (its near end is cut to a point aimed at the dot). Callout and Frost stay for comparison. The globe's own controls are fixed at the kept defaults; the controls are now the pins' (dot size, gap, tilt, point length, bookmark colour, text size, region and country).

Reaction: none of these. The dots should be small plain red dots without the white outline, with a simple bookmark close next to the dot. All five were removed; the one version now is **Bookmark**: a 5px crimson dot and a small crimson bookmark beside it that fades in. Controls: dot size, gap, bookmark colour, text size, region and country.

Selected dot (2026-12-02): the owner asked to put the pop-up back on the right of the globe, with the globe and the pop-up centred together as one element, and to show which dot is selected. The pop-up's box keeps one size, as wide as the longest town, so the pair doesn't shift; on narrow sheets it goes under the globe. The next dot is selected as the globe starts to turn to it. Three versions: **Ring** (a thin ring closes in round the dot), **Ripple** (soft rings spread from it) and **Thread** (a fine line ties the dot to the pop-up). Controls: dot and selected dot size, ring, ripple or line values, how pale the other dots are, and the pop-up plain or like a bookmark.

Reaction: try Ring, but its animation was too much. The ring no longer shrinks into place; it fades in and out over 200ms, and the dot changes size at once. The owner also asked for paler dots when not selected, so the overlap of Batumi and Tbilisi looks better: they are at 45%.

Then (2026-12-02): no ring. The selected dot just goes from pale (45%) to full colour and gets bigger (5px to 8px, the owner's value, 240ms). Ring, Ripple and Thread were removed. Controls: dot and selected dot size, how pale the other dots are, grow time, pop-up plain or like a bookmark.

Pause (2026-12-02): the owner asked for a control to stop the animation. A small pause and play button sits above the pop-up, black and crimson on hover (first in the corner beside the globe; the owner moved it). Pausing lets the current turn finish; play goes on to the next stop. A clicked dot sets where the loop goes on from. Hidden with reduced motion, where the globe doesn't loop.

Pop-up (2026-12-02): the owner finds the plain box boring, and some towns will have a line of text; sample text for now (Amursk: Born and raised; Vladivostok: Translation student, French and English; Yekaterinburg, Batumi and Dubai: the role). First round: **Caption** (no box, a large town name), **Index card** (ruled, with the region on a tab) and **Note** (the folder's sticky note).

Reaction: no sticky notes for sure; it should be something simple. Note was removed, and Index card lost its ruled lines. Now: **Caption**, **Edge** (text beside one thin crimson line) and **Tab** (the region on a bookmark tab, on a plain card). The globe's dots are fixed at the owner's values (5px and 8px, 45%, 240ms).

Reaction: try Edge without its line. It became **Plain**: the town in bold, the region in grey and the text under it. Then the owner asked to combine it with Caption: **Label** has the crimson region in small capitals and the large town name from Caption, and the plain dark text without a line from Plain.

**Decision (2026-12-02): Label is the pop-up to keep.** Caption, Plain and Tab were removed. The owner also removed the short biography and "How I work" from the page: About holds only the globe, centred on the sheet.

Real page (2026-12-02): the owner approved building it (`docs/plans/2026-12-02-about-globe.md`). The globe is now a plain Astro component with a small script, and it starts once the sheet has opened. The owner tried the preview on their iPhone and approved it, so the `/lab/about` exploration is removed.

Summary (2026-12-02): the owner asked to add their own summary above the globe, in three short paragraphs. It uses the Resume's text size, and the globe sits in the space below it, well above the middle (first in the middle; the owner asked twice to move it up a little, then a tiny bit down, then up a bit again with tighter gaps between paragraphs). The summary ends with a sentence that links to the Resume page, followed in the same paragraph by "Feel free to reach out on LinkedIn or by email", both linked. The owner wasn't sure about adding Instagram, so it's left out for now.

Globe title (`/lab/globe-title`, 2026-12-02): the owner wants a small title for the globe, something like "I've moved quite a lot", but isn't sure where it wouldn't look awkward. The lab shows the real About page with the title in four places, with controls for the wording and the look:

1. **Section:** small crimson capitals above the globe, in line with the text, like the Resume's section titles.
2. **Arc:** curved along the top of the globe.
3. **Lead-in:** a quiet line at the top of the town's column, so it leads into the towns.
4. **Caption:** a quiet line centred under the globe.

Reaction: work on Arc, and make it more subtle. Two quieter arcs replace it: **Whisper** (14px regular grey, closer to the globe; it was 18px, medium and dark) and **Fine capitals** (11px grey capitals, widely spaced). The other three stayed for comparison.

Then (2026-12-02): the owner asked to try the arc at the bottom too. **Cradle** is Whisper and **Capitals hem** is Fine capitals, both curved along the bottom of the globe and read from left to right. Section, Lead-in and Caption were removed.

**Decision (2026-12-02): Whisper**, with "I've moved around quite a bit", now on the real About page. The exploration is removed from the lab.

Town text (2026-12-02): the owner wrote a line for each stop, and the second visit to Vladivostok has its own line. The lines are the owner's, with the English smoothed.

Summary links (`/lab/about-links`, 2026-12-02): the full underlines on "my resume", "LinkedIn" and "email" feel noisy. The lab shows the real About page with three quieter looks:

1. **Hairline:** keeps the underline, but thin and faint (25% of the text colour); it turns solid on hover. Controls: underline strength, thickness and gap.
2. **Ink:** no underline; the links are crimson, and the underline only shows on hover. Controls: colour, weight, and whether hover underlines.
3. **Marker:** no underline; a soft Dusty Rose band sits behind the lower third of each link and fills the whole word on hover. Controls: colour, band height and strength.

Reaction: the owner tuned Hairline to 50% strength, 1px thick and a 0.225em gap, now its defaults.

**Decision (2026-12-02): Hairline.** Ink and Marker are removed from the lab.

Full version in the lab (2026-12-02): `/lab/about-links` has Rest, Hover, Keyboard focus, Pressed and Stress (a long wrapping link, one letter, emoji, Cyrillic, descenders, an address with no spaces and five links in a row, at 320px). Nothing broke at 320px, 200% zoom, larger text, in forced colours or in print.

On the real page (2026-12-02): the owner approved it, so Hairline is now About's link style, and `/lab/about-links` is removed.

### Closing a page on phones (`/lab/close`, 2026-12-02)

The owner's request: on phones the only way to close an open page is to tap the strip of folder at the bottom, which isn't obvious. A close button is needed. More phone changes will follow.

Prototype: the lab shows the real site in a frame, with the close control added to it, so it opens, switches and closes with the real motion. It appears only in the phone layout (Pull up). Three versions:

- **Corner:** a round cross in the sheet's top right, level with the title (like the close button on Apple Maps and App Store cards). It stays put while the text scrolls. On Resume the contact icons move left to make room. Controls: circle size, cross size, circle style (tint, outline, none) and place (title row, the very corner, or on the edge: a white circle sitting on the sheet's corner, half over the paper).
- **Handle:** a short grey bar at the top centre of the sheet, like the grabber on iOS sheets, or a down chevron. It says "put the page back down". Tap only for now; dragging down isn't built. Controls: shape, width, thickness and distance from the top.
- **Tab:** a third tab next to About and Resume on the folder's edge, with a cross or "Close", in the bookmarks' shape. It's where the thumb already is. Controls: label, colour (paper, cream, ink), width and place (after Resume or far right).

Reaction: try more versions based on Corner, closer to the corner itself. Added "on the edge" to Corner's places, and two new versions:

- **Dog-ear:** the sheet's top-right corner is folded down like a page corner, with a small cross on the fold. Tapping the fold closes the page. Reaction: the owner likes it and asked for it subtler: a lighter grey (4% ink, was 7%), a softer shadow on the fold (8%, was 18%, and tighter) and a bigger cross (12px, was 10px). The back stays grey and the cross stays, so those choices are gone. Reaction: the cross closer to the flap's edges, so a "Cross inset" control (centre to the flap's left and bottom edges) replaced the flap's middle (16px). The owner's tuned values are now the defaults: **48px fold, 4% grey, 14% shadow, 14px cross, 14px inset**. Controls: fold size, grey, shadow, cross size and cross inset. On the real site the owner moved the cross 1px right and 1px down: it now sits 8px from the fold's left edge and 6px from its bottom (2026-12-02).
- **Notch:** a quarter circle is cut out of the sheet's corner, echoing the folder's half-circle thumb cut, and the cross sits in it on the background. Controls: notch radius, cross size and weight, and an optional thin rim.

The owner's idea: on phones, Resume's contact icons (email, LinkedIn, GitHub, download) move from the top bar onto the name's line, aligned to the right edge, so the top right is left to the close control. At 26px the name wrapped onto two lines at 320px wide. The owner asked for tighter icon spacing and a smaller name: now **22px** (from 26px) with **11px** between the icons (from 14px; the owner's tuned value), so the name stays on one line at 320px with about 7px to spare. Every version has "Resume name size" and "Resume icon gap" controls.

**Dog-ear is the winner** (2026-12-02), with the icons on the name's line on Resume. Corner, Notch, Handle and Tab are removed from the lab.

Full version in the lab (2026-12-02): `/lab/close` has every state: About, Resume, Hover, Pressed, Keyboard focus, Scrolled, Very large text and Stress (320px, 150% text, a long name). New since the prototype:

- **Sizes in rem**, so the fold, cross and Resume name grow with the reader's text size.
- **Hover** (mouse only) darkens the fold by 3% and **pressed** by 6%, with half the shadow, as if the fold is pushed flat.
- **Keyboard focus** turns the fold dark with a white cross (16.8:1 against the page). The fold is the first stop in the sheet, after the bookmarks, and its name is "Back to the folder", like the desktop's keyboard-only link, which it replaces on phones.
- **Windows high contrast:** the fold becomes a solid triangle in the text colour with the cross cut out, and focus shows as a ring.
- **Resume icons:** when the name doesn't fit beside them (very large text, a long name), the icons move to their own line, right-aligned, instead of the name breaking mid-word.
- **Tap areas:** the fold takes taps over its whole 48px corner. The Resume icons take taps over 28 × 44px, above the 24px minimum.
- **Scrolling:** text that scrolls under the fold is hidden by it, like a real folded page.
- Desktop is unchanged: no fold, and the icons stay in the top bar.

- **Motion:** opening, closing and switching were checked at 10× slower. The fold rides with the sheet in all three. With Enter on the fold, the page closes and focus returns to its bookmark with the cover open.

To build in: the sheet's shadow must follow the cut corner, so it moves from the sheet to a layer behind it, cut to the same shape. A shadow `filter` on `.page` itself, the element the view transition captures, made the sheet vanish halfway through closing.

Not checked: Windows high contrast and Reduce motion can't be switched on from the page, and a real phone. Only a word longer than the line (the stress name at 150% text) still breaks mid-word.

On the real site (2026-12-02): the owner asked for the real version. The exploration is removed from the lab.

- **Fold:** the sheet's "Back to the folder" link is the fold on phones and stays a keyboard-only link on the wide layout, so both layouts have one close link in the same place in the tab order.
- **Resume icons:** on phones they are part of the name's line; the copy in the top bar shows only on the wide layout.
- **Desktop and print** are unchanged: the printed Resume is identical, pixel for pixel, on its first page.

### LinkedIn and GitHub as bookmarks (`/lab/links`, 2026-12-01)

The owner asked to try removing LinkedIn and GitHub from the footer and adding them as bookmarks that look secondary to the page bookmarks (smaller, maybe), with icons on phones to save space. The lab shows the real site in a frame without its footer and adds the links to the real folder, so the motion and phone layout are real. No references.

First round: **Siblings** (smaller paper bookmarks under Projects), **Ribbons** (thin cloth ribbons hanging from the bottom) and **Hem** (two small tabs under the bottom edge, in the folder's own olive with crimson names).

Reactions (2026-12-01): they should be in the folder's bottom right corner, on the right. The owner kept **Hem's design**, but horizontal: the tabs come out of the right edge just above the bottom corner. They peek out more, with the LinkedIn and GitHub icons on the peeking part on desktop too; on hover the full tab slides out with its name. Siblings and Ribbons are removed.

Then closed, the icons peeked 24px and the tabs slid out after the page bookmarks; with a page open only the icons showed.

Reaction (2026-12-01): the olive is too bright, because these are secondary links that shouldn't take much attention. The hover motion should be in unison with the page bookmarks, not each group in its own way. Three quieter versions of the same tabs:

1. **Faded** (default): the olive washed out to a pale tint, with dark olive ink.
2. **Paper:** the name band's paper with a hairline edge and grey ink.
3. **Frosted:** translucent grey like the cover, with grey ink.

Controls in each: Ink (grey, olive, crimson), Strength, Peek when closed (default 22px), Size. The tabs land on the same line as the page bookmarks, so they're narrower than before (58px, like the page bookmarks), and hovering one pulls it out the same 6px. With a page open the names stay out, like the page bookmarks. On phones nothing changed except the colour.

Motion: first all five bookmarks slid out at the same moment. Reaction: that's not how it was before; the page bookmarks should keep sliding out one after another. Their stagger is back as it was (50ms apart opening, 30ms closing). The links then followed in the same rhythm ("side by side", or "one wave" after Projects).

Decision (2026-12-01): the page bookmarks keep sliding out one after another, and **LinkedIn and GitHub slide out together**, at the same time, starting with the first page bookmark. They go back in together too. The Motion control is gone.

Reaction (2026-12-01): try **Frosted**, but in other colours than grey, subtle and pale. Faded and Paper are removed. Five frosted tints, with the cover's soft sheen and dark ink in the same hue: **Blush** (the Resume bookmark's pink), **Ice** (the Projects bookmark's blue), **Pear** (the envelope's olive), **Sage** (grey-green) and **Sand** (warm beige). Controls: Ink (tinted, grey, crimson), Strength (default 45%), Peek when closed, Size.

Reaction (2026-12-01): **keep the grey**, and look at different shades of it. The tints and their sheen are removed. Five greys: **Frosted** (the grey the owner kept, unchanged), **Mist** (lighter, with a hairline edge), **Stone** (warm), **Slate** (cool, bluish) and **Smoke** (darkest). Controls: Ink (grey, black, crimson), Strength (30 to 38%), Peek when closed, Size.

Decision (2026-12-01): **Frosted is the winner**, the grey at 30% strength with grey ink. The other greys are removed.

Full version (2026-12-01): `/lab/links` now has every state on the real site in a frame: Live, Open, Hovered, Pressed, Focused, Page open, Phone, Reduced motion and Stress. Each link exists once; it moves with the bookmarks when a page opens and closes.

Reactions while it was built:

- **Alignment:** the links looked uneven, because a hovered one came out 6px further like the page bookmarks. They no longer come out further; hover darkens the link and underlines its name, like the footer links. Keyboard focus looks the same; on phones, where there's no name, a line appears under the icon.
- **LinkedIn icon:** its letters sat lower than the word next to them. A solid square badge was tried; the owner preferred the first one, the letters "in". They now share the word's baseline.
- **Icon gap:** a little more space between the name and the icon (5px, was 3px).

What changed underneath: pressing darkens the tab. On phones with a page open, the links leave the tab order. On phones the scene is 320px wide (was 296px), so the tabs always have room with large text; the folder stays the same size from 320px up. Touch targets are at least 24px, also on phones held sideways. A very long name is cut with an ellipsis.

On the real site (2026-12-01): the owner said to add it. The links are part of the folder (`src/components/folder/links.astro`), the footer is gone, and the exploration is removed. Without the footer, the folder is centred in the whole window, 22px lower than before.

Reaction (2026-12-01): the owner doesn't like LinkedIn and GitHub staying out while a page is open. Now they tuck back in with only their icons showing, and the page bookmarks still stay out. First both slid out when the pointer was on either one. Reaction (2026-12-02): they should open one by one, like the page bookmarks. Now each slides out only under the pointer or with keyboard focus.

### Handwritten sticky note (`/lab/handwriting`, 2026-12-02)

The owner wants their own handwriting on the sticky note instead of the stand-in font. They wrote "Hey there! What are you doing here?" twice with a black marker on paper and sent a photo. Each version was cut out of the photo, the lighting evened out, the paper texture dropped, and the ink traced into a vector drawing with potrace, so it stays sharp and its colour is set in CSS. The lab shows the real home page in a frame and puts the drawing on the note in place of the text. The "T." signature is gone, since the sample has none.

1. **Bouncy:** the top version, larger and livelier, with the lines rising to the right.
2. **Tidy:** the bottom version, steadier and more evenly spaced.

Controls: Writing width (76px), Ink weight (extra stroke to thicken thin lines, 0px), Ink (the note's current blue, or black like the marker). If the owner doesn't like either, the fallback is to write it again in Procreate with an Apple Pencil and export a transparent PNG.

Then the owner asked to remove the frost, to see the writing plainly. The lab now hides the frosted front of the cover; the paper band stays. The home page keeps its frost.

Then the owner asked to split the writing, to move and size its parts separately. Each version is now two drawings cut from the same tracing: **Greeting** ("Hey there!") and **Question** ("What are you doing here?", on its two lines). By default they sit where the single drawing was. Controls: Size, Across and Down for each part, and Ink. Writing width and Ink weight are gone.

Then the owner asked to split the question too, and to drag the parts on the note instead of using sliders. Each version is now three parts: **Hey there!**, **What are you** and **doing here?** Drag a part to move it; drag the small square at its bottom-right corner to resize it. A dashed outline shows the part under the pointer. The Controls panel keeps only Ink; Copy still lists every part's size and position, and Reset puts them back. For this, the lab has a new kind of control, set by dragging on the page: it's saved and copied like the others but has no slider.

Then the owner asked that clicks in this lab stop opening the About page. Clicks in the lab's frame now do nothing, so the home page stays put. Blocking only links wasn't enough: on the site, a click anywhere on the folder opens the first page (About), and that included clicking the writing. The real site is unchanged.

The owner arranged **Tidy** larger, filling the note, and pasted its Copy line; these are now Tidy's defaults: Hey there! 67px wide at 12px across and 14px down; What are you 78px at 5px across and 35px down; doing here? 61px at 20px across and 45px down; blue ink.

**Decision (2026-12-02): Tidy** is the handwriting to keep. Bouncy is removed from the lab.

On the real site (2026-12-02): the owner said to put it on. The sticky note on the home page now carries the three Tidy drawings at the owner's sizes and positions, in the blue ink, instead of the stand-in font and "Hi there! Pick a stamp to look around. T." They're sized in `rem`, so they grow with the reader's text size like the rest of the folder. The exploration is removed, including the lab's drag-to-place control, which nothing else used.

### Sheet's bottom edge on phones (`/lab/sheet-edge`, 2026-12-02)

On phones the owner finds the bottom of an open page awkward, as if cropped: the sheet ends, then a gap, then the tabs, then a strip of blurred frost with half the thumb cut. Three widths are stacked (sheet, folder, tabs) and nothing overlaps. The owner's idea: move the sheet further down so the tabs cover it.

The lab shows the real site in a phone-sized frame (390×844, or the full window on a phone) and restyles only the bottom edge. The sheet lies behind the folder, so the tabs sit in front of it, and the text stops and fades at the tabs' top edge. Three versions were tried:

1. **Tucked:** the owner's idea. The sheet runs down behind the tabs and the folder's strip.
2. **Tab bar:** the folder sinks out of sight and only the tabs show, flush with the bottom of the screen, like an app's tab bar.
3. **Pulled:** the folder grows to nearly the screen's width, and the sheet is as wide as the CV inside it, as if pulled out of the folder, with white paper continuing under the frost.

The owner wanted the sheet even lower than the tabs' bottom edge, so Tucked's sheet can also slide behind the folder's strip, with its edges showing on both sides of the folder.

**Decision (2026-12-02): Tucked**, with the owner's values: folder peek 24px (was 32px), sheet 48px behind the tabs (so 12px behind the strip), side margin 14px (was 12px). Tab bar and Pulled are removed from the lab.

Switching pages: the owner noticed the slide between pages broke. While the pages slide, the sheets are drawn above the live folder, so they covered the tabs and the strip and then dropped behind them at the end. In the lab the tabs now ride above the sheets during the slide, as they already do when a page opens or closes.

Opening: the owner saw the bottom of the sheet jump lower and under the folder at the end of opening. Two causes, both fixed in the lab:

- While moving, the sheet was cut in a straight line at the folder's top edge, across its whole width. At rest it lies behind the folder, so on both sides of the folder its edge shows 12px lower, and those strips dropped at the end. Now, during every move (opening, closing, switching), only the folder's own shape is cut out of the sheet, so the sides are already where they rest.
- The page change replaced the page's `<head>` and dropped the lab's styles for a moment, so the opening was planned for the default folder peek (32px) instead of 24px. The lab's styles now stay through every page change.

The owner confirmed the opening looks fine now (2026-12-02).

On the real site (2026-12-02): the owner said to build it. On phones and upright iPads (the Pull up layout) the folder now lies over the sheet: folder peek 24px (was 32px), side and top margins 14px (were 12px), and the sheet runs 12px under the folder's top edge (19px on iPads, at 1.6×). The page's text stops and fades at the tabs' top edge; the strip under the tabs is plain paper. Only the folder takes taps, so the sheet beside the tabs stays readable and tappable. While a page opens, closes or switches, the tabs stay in front and only the folder's own shape is cut out of the moving sheet, so nothing jumps at the end. On the first load of a page, the folder's fade-in now starts at the folder's top edge, so it no longer washes over the sheet, and the tabs fade in on their own with the same timing. Only the two 12px strips of sheet beside the folder fade in with it, because the folder's shadow lies over them. Desktop and iPads held sideways are unchanged. The exploration is removed from the lab.

### Link preview (`/lab/link-preview`, 2026-12-02)

For the launch: the card LinkedIn, Telegram and Slack show when the site is shared. The owner chose one image (1200 × 630) for every page, with each page's own title and description, and asked for description drafts. The lab shows the image large and inside mock LinkedIn, Telegram and Slack cards.

- **Folder:** the closed folder from the home page, centred. Controls: size, tilt, background.
- **Close-up:** zoomed into the cover, so the name band fills the image. Controls: zoom, focus height, tilt, background.
- **Band:** the owner's idea. The folder's paper band on its own, without the frosted folder behind it, with the favicon on it. Controls: zoom, across, favicon size, gap and place (before the name, end of the band, on the corner), band shadow, background (now also Crimson and Blush). The owner asked for a bigger favicon with the two lines closer: before the name, the name's capital tops and the role's baseline now line up with the favicon's top and bottom edges (42px favicon, 14px gap). Then the owner asked for the cover's frost behind the band, with nothing under it: a Frost control (Full: the frost over the whole image; Cover: the cover's sheet with its edges; Off). Then the owner asked for the two lines even closer. The owner then chose three independent controls with no edge alignment: Favicon size (40px), Text size (120%) and Line gap (9px, between the name's baseline and the role's capital tops). The favicon is centred on the two lines, and the band widens to fit. The owner's tuned values are now Band's defaults: **zoom 370%, favicon 44px, text 105%, line gap 12px, favicon gap 12px, before the name, Full frost, no band shadow, Olive background**. Band shadow had too little range to see; it now goes up to 50%. The owner couldn't see the band's paper texture: it's there, but faint (10% and 20% noise, as on the site), and the zoom enlarges the grain into soft blotches. New controls: Paper texture (strength, 100% = the site) and Grain (Zoomed, or Fine to keep it the site's size).

**Decision (2026-12-02): Band** is the link preview. Folder, Close-up, Open and Note are removed from the lab. The text: each page keeps its title ("Taya Gorbunova", "About | Taya Gorbunova", "Resume | Taya Gorbunova"), and the description is open again: "Product engineer" repeats the image, and where the owner lives doesn't matter. The owner wants one line for every page, generic. **Decision: "My resume and a bit about me"** on every page, with no full stop. On the real site (2026-12-02): `public/link-preview.png`, captured from the lab, and the share tags in `src/layouts/site.astro`. The exploration is removed from the lab.

- **Open:** the wide layout with About or Resume open beside the folder. Controls: page, window width.
- **Note:** the handwritten sticky note large, with the name on a paper band. Controls: note size, tilt, background.

Every version has Text (four description drafts: Today, Hello, Story, Short) and Cards show (Home, About or Resume).

### 404 page (`/lab/not-found`, 2026-12-02)

For the launch: a wrong address gets a page in the site's style. The owner asked to explore both shapes: a sheet over the folder, and the closed folder with a note. Each has a Desktop or Phone frame.

- **Sheet:** a sheet over the folder like About and Resume, with no bookmark marked current. Controls: text, tab (none, "404", "Not found"), full or short sheet, heading size.
- **Slip:** the closed folder with a paper slip saying the page isn't here. Controls: text, place, tilt, width.
- **Band:** the closed folder, with the band's "Product Engineer" line replaced. Controls: line, ink.

Reaction (2026-12-02): the owner picked the sheet and asked for it to be more interesting: text in the centre, sticky notes or bookmarks. Slip and Band are removed. Four sheet versions, each with Frame, Text and Ways out (text links to About and Resume, bookmark-style tabs in their colours, or none):

- **Plain:** the first Sheet, text at the top.
- **Centred:** a large heading in the middle of the sheet, with About and Resume as bookmark tabs under it.
- **Sticky note:** the owner's handwritten "Hey there! What are you doing here?" on a sticky note stuck to the sheet, with the line under it. Controls: note size, tilt, place.
- **Bookmark:** the sheet's own tab looks missing: a dashed outline (or grey, or crimson) labelled "404", "Not found", "Missing" or blank. Controls: style, label, heading size, text place.

Reaction (2026-12-02): the owner likes Bookmark with the tab in olive (the folder's envelope colour, crimson ink like the favicon), and wants to compare it with Sticky note. Plain and Centred are removed.

**Decision (2026-12-02): Bookmark**, with the olive tab. Sticky note is removed from the lab. On the real site (2026-12-02): `src/pages/404.astro` is a sheet over the folder like About and Resume, with an olive "404" tab in crimson ink, "Nothing here" and "This page doesn't exist. Try About or Resume." No bookmark is marked current, and it has no canonical link. The exploration is removed from the lab.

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

### Favicon (`/lab/favicon`, 2026-11-16)

The owner's first idea: a green circle in the folder's colour with "TG" in the blue of the Projects bookmark (Neon Pear #C6B63B and Arctic Blue #BAD2E8). Three versions: **Bold** (heavy Helvetica), **Band** (DM Mono, like the folder's band) and **Sticker** (rounded letters, cream outline). Reaction: "kinda bad". The two colours are about equally light, so the letters disappear at tab size, and stock fonts look generic.

Second round: marks made from the folder's bookmarks (**Peek**, the closed folder in miniature with its bookmark ends; **Stack**, the three bookmarks alone; **Ribbon**, an olive square with a notched ribbon). The owner meant something else: no folder, just one bookmark on its own with a version of their name on it.

Third round: a lone paper bookmark like the ones on the folder, with a square cut end, a rounded end and an uppercase DM Mono label at the rounded end. Every version has the sleeve's Palette control (default Olive) and takes the bookmark's own fill and ink. The page shows the icon large, at 16 to 64px, and in a light and a dark browser tab bar, and it sets the lab tab's own icon.

1. **Label:** one level bookmark across the square, cut end at the left edge, name at the right end. Controls: Bookmark (about, resume, projects; default projects), Name (TG, T.G., TAYA, T.; default TG), Bookmark height, Letter size.
2. **Tossed:** the same bookmark lying at an angle, as if dropped on a desk. Controls: Bookmark, Name (default TAYA), Tilt, Letter size.
3. **Pair:** two bookmarks, one under the other, "T" on the About one and "G" on the Projects one, the top one a little shorter. Controls: Stagger, Bookmark height, Letter size.

Reaction: "nah, all bad". After three rounds of guesses, the next step is real references before any more versions.

References (`/lab/favicon-references`, 2026-11-16): a board of 20 real favicons from personal sites, studios, type foundries and apps, in six kinds, each at 64, 32 and 16px: just a dot (rauno.me, frankchimero.com, nothing.tech), lettermark with a voice (gwern.net, klim.co.nz, kinfolk.com, posthaven.com), tiny drawing (maggieappleton.com, robinrendle.com, poolsuite.net), a symbol (avara.xyz, tldraw.com, mschf.com, are.na, jvns.ca), pattern (instrument.com, cosmos.so, readymag.com) and your face (joshwcomeau.com, leerob.com). The owner chose: a crimson T on a blue background.

Fourth round: one crimson T (Crimson Ink #8B162B) on Arctic Blue (#BAD2E8), the colours of the Projects bookmark. The versions differ only in the T's typeface; the lab loads three display fonts from Google Fonts for them. Controls on all four: Shape (rounded, square, circle; default rounded), Letter size, Background and Letter colours.

1. **Gothic:** blackletter T (UnifrakturMaguntia), like gwern.net and Klim.
2. **Editorial:** fat high-contrast serif T (DM Serif Display), like Kinfolk.
3. **Italic:** slim serif italic T (Instrument Serif).
4. **Band:** DM Mono T, the folder band's typeface.

Then the owner asked for "TG" instead of the single T. Same four typefaces, colours and controls; the letters now shrink to fit 84% of the icon's width when they would run wider.

Picked (2026-11-16): **Band**. The owner pointed at the folder band's "Taya Gorbunova" (DM Mono, weight 500) and said to use that font. Gothic, Editorial and Italic are removed, and the lab no longer loads their fonts. The favicon is "TG" in DM Mono 500, Crimson Ink on Arctic Blue, rounded square.

Green outline (2026-11-16): the owner asked for a green outline. It's Neon Pear (#C6B63B), the folder's colour, drawn as a band inside the icon's edge; the letters size to the blue area inside it. Crimson and Arctic Blue are now fixed. Controls: Shape, Letter size, Outline width (default 8% of the icon) and Outline colour.

Lowercase (2026-11-16): the owner asked why the capitals looked stretched. They weren't distorted: DM Mono's capitals are narrow, and "TG" filled most of the icon's height. The owner then asked for lowercase, so the mark is now "tg". The g's descender is included when centring, so the pair sits in the middle of the blue.

"t." (2026-11-16): lowercase "tg" reminded the owner of something; it reads as Telegram's usual short name. The mark is now "t.", like the full stop after "Taya Gorbunova." on the band. In DM Mono the dot sat a full letter-width from the t, so the owner asked to tighten it: the t and the dot are now placed by their own shapes with a Dot gap between them (4% of the blue area, then 7% when the owner asked for a bit more space), and Letter size sets the height again.

Outline and background choices (2026-11-16): the owner asked to try a pink outline, no outline and a green background. Outline is now a choice (green Neon Pear, pink Dusty Rose #F9B6B8, none), and Background is a choice (blue Arctic Blue, green Neon Pear); defaults stay green outline on blue. The outline width is fixed at 8% so the panel stays at five controls: Shape, Letter size, Dot gap, Outline, Background.

**Winner (2026-11-16):** "t." in DM Mono 500, Crimson Ink (#8B162B) on a Neon Pear (#C6B63B) rounded square, no outline. Letter size 63%, dot gap 7%. These are now the lab's defaults.

Shipped (2026-11-16): the favicon is in the site. `public/icon.svg` holds the "t." as vector outlines taken from DM Mono 500 (so it doesn't depend on the web font loading), on the green rounded square. `public/favicon.ico` is a 32px fallback and `public/apple-touch-icon.png` a 180px full square (iOS rounds the corners itself). The home page's `<head>` links all three. Contrast: crimson on green is 4.52:1, just above WCAG AA for text. The favicon lab and the reference board are removed.

Replaced (2026-11-30): the owner supplied a new "t." from their Figma file, a handwritten t with round ends and a dot. The colours stay Crimson Ink on Neon Pear; the background has rounded corners (13% of its width; the owner tried 22%, 16% and 10%); the "t." is 79% of the icon's height, centred, because the supplied 68% looked very small in a browser tab and 82% a tiny bit too big; the supplied files were full squares, and the Apple icon stays square because iOS rounds it. `public/icon.svg`, `public/favicon.ico` (16, 32 and 48px) and `public/apple-touch-icon.png` (180px) replace the DM Mono ones.

Page background, again (2026-12-01): the owner tried very pale versions of the main colours for the whole page: **Blush** (red), **Butter** (yellow), **Mint** (green), **Sky** (blue) and **Lilac** (violet). Decision: keep the current Bisque. The exploration is removed.

Typeface (2026-12-01): the owner doesn't want a mono font any more, because it looks too AI. `/lab/typeface` shows the real site in five proportional typefaces, with sample text on the pages:

1. **Stationery:** Zen Maru Gothic, a soft Japanese sans with round ends, like the handwritten "t." favicon.
2. **Office:** Libre Franklin, a plain American sans.
3. **Modernist:** Jost, a geometric sans in the spirit of Futura.
4. **Letterpress:** Besley, a Clarendon serif with sturdy, rounded slabs.
5. **File label:** Archivo Narrow, a narrow bold sans.

**DM Mono (now)** is there to compare. Controls: Name size, Weight, Text size, Bookmarks (capitals or as written). Eighteen free typefaces were compared on the band first. Inter, Geist, Space Grotesk, Instrument Serif, Playfair and Fraunces were left out, because AI-made sites use them a lot. The lab loads the fonts from Google Fonts; the winner will be hosted with the site.

Second typeface round (2026-12-01): the owner asked which fonts suit the folder, then asked to keep **Modernist** (Jost) and try different options as well. Office, Letterpress and File label are removed; Stationery stays as Claude's recommendation. Three new ones join them, picked from twenty-one compared on the band: **Deco** (Josefin Sans, a more elegant geometric sans with a low waist), **Worn** (Averia Sans Libre, soft and uneven edges, like print worn down by use) and **Pen** (Klee One, neat pen handwriting from Japanese textbooks). Same controls. Reaction: none of them, maybe Modernist; nothing flashy or fancy.

Third typeface round (2026-12-01): quiet, plain sans-serifs next to **Modernist** (Jost), picked from twenty-four compared on the band. All have the same weight and capitals on the bookmarks, and sizes matched by eye and measurement, so only the typeface differs: **Plain** (Arimo, like Helvetica), **Airy** (Zen Kaku Gothic New, an open, light Japanese sans), **Slim** (Source Sans 3, narrow and readable) and **Warm** (Karla, compact with a little character). Deco, Stationery, Worn and Pen are removed. Same controls. The owner didn't pick one and asked to go back to mono, but less obvious.

Fourth typeface round (2026-12-01): less obvious mono, picked from sixteen compared with DM Mono on the band: **Halfway** (Sono, whose Mono control goes from normal to fully mono), **Writer** (iA Writer Quattro, a mono look with four letter widths), **Narrow** (M PLUS Code Latin, a true mono with slimmer letters), **Tight** (DM Mono with its letters closer together) and **Accent** (Karla for the name and text, DM Mono only on the small labels). **DM Mono (now)** is there to compare. Controls as before, plus Mono, Width or Spacing where the typeface has one. Writer loads from jsDelivr, the others from Google Fonts. Then the owner asked to see **Modernist** (Jost) again; it replaces Narrow. Then the owner asked for their name in DM Mono and the rest in Modernist: **Nameplate**, which replaces Tight.

Fifth typeface round (2026-12-01): the owner likes Modernist but finds it a bit too much for plain long text, and asked for something similar but more subtle. Picked from nineteen compared with Jost on a paragraph: **Gentle** (Afacad, the closest to Jost, with softer curves), **Even** (Nunito Sans, in the spirit of Avenir), **Familiar** (Cabin, geometric but closer to Gill Sans) and **Pair** (Jost on the folder and headings, Nunito Sans for the reading text). **Modernist** stays to compare. About has a long sample text. Nameplate is now a Name font control (own font or DM Mono) on every version. Halfway, Writer and Accent are removed.

**Winner (2026-12-01):** **Gentle** (Afacad). The other versions are removed.

On the real site (2026-12-01): the owner asked to build it. Afacad replaces DM Mono everywhere, including the boarding pass, and is hosted with the site as one 21 KB file. Text is 1.2 times larger than in DM Mono (the name 26px instead of 19px), because Afacad's letters are small for their size. The boarding pass keeps its sizes, as in the lab. Bookmarks stay in capitals, with a little less space between letters. The favicon is the owner's drawing, so it doesn't change. The exploration is removed.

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
