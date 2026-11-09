# Workstation sketch: spec and build plan

Started 2026-11-03. A project page about Taya's four years on ANNA Money's internal operations console ("Workstation"). The real product can't be shown (internal, customer data everywhere), so the page is a sketch of it: a hand-drawn console with invented data, annotated with what Taya built and how it works. It should work as a case study and as a fun piece of web on its own.

## Audience

Both recruiters and engineers, in layers: the top level reads in under a minute (what the console was, what Taya owned), and the detail (architecture, migrations, design system) is there for whoever digs.

## Safety rules (apply to every version)

- No real data, screenshots, customer names, colleague names, internal service or repo names. Packages are shown with generic names (`@ws/ui`, `@ws/widgets/compliance`).
- Financial-crime and compliance tooling is described by what it lets agents do, never by how it decides: no alert rules, no risk-score logic, no check thresholds, no block or freeze triggers.
- Numbers only from the CV: about 150 people, 40+ widgets, about 35 repos merged, about 25 widgets migrated, 700+ reviews, 20+ codebases on the design system, 22 engineers and 6+ teams on the AI standards, 45% fewer review comments.
- Naming ANNA Money as the employer is fine.
- Site copy avoids em dashes.

## The shared sketch

One sketched console used by all six versions, laid out on a fixed 1120 × 700 scene (scaled to fit) so every part's rectangle is known and overlays can line up with it:

- **Rail** (left, 64 wide): sections: Chat, My cases, Search customers, Ask, Tools.
- **Top bar** (48 tall): one tab per open customer, plus "Take next".
- **Chat** (left panel, 456 wide): the real-time conversation with one invented customer.
- **Widget panel** (right, 600 wide): tabs Profile, Accounts, Compliance, Tasks, History; each tab body is a widget.
- **History** is the case timeline: chat, documents, receipts and checks in one line.

The annotated parts: shell, rail, chat, widget panel, accounts, compliance, tasks, timeline, design system, platform library, and two behind-the-scenes notes (code review and AI standards; releases and the monorepo). Each has a title, a one-line summary for recruiters, a longer story, and tech tags.

Sketch styles, switchable on every version: **pencil** (graphite on off-white, hand-drawn wobble, handwritten labels), **blueprint** (white lines on blue with a grid), **wireframe** (clean grey lines). A wobble control sets how hand-drawn the lines are (0 turns it off). Secondary text is drawn as grey "scribble" bars, the way wireframes do, so the sketch never pretends to be the real UI.

## The six versions

1. **Memo:** a still sketch and a pinned memo with the overview. Numbered marks sit on the parts; hovering or clicking a part highlights it, dims the rest, and the memo switches to its story. Controls: style, wobble, marks (numbers, labels, hidden), memo side.
2. **Playable:** the sketch works. Tabs switch, a fake customer replies, a KYB checklist runs its steps, a card can be frozen and unfrozen. Notes are small pins you can open. Controls: style, wobble, notes (pins, hidden), reply speed.
3. **X-ray:** drag a lens over the console to see what it's built from: widget outlines, package names, stores, the design-system parts. A caption names the part under the lens. Controls: style, wobble, lens size, mode (lens, split).
4. **Exploded:** the console taken apart like an assembly drawing: shell, chat, widgets, design system and platform library float as layers with leader-line labels. Hover a layer to lift it and read about it; click to put it back together. Controls: style, spread, angle.
5. **Time-lapse:** a 2022 to 2026 slider; the sketch changes as you drag (Redux to MobX, chat rewrite, React Aria controls, about 35 repos merging into the monorepo, CRM folded in, the case timeline and Ask appearing), with a note at each milestone. Controls: style, wobble, autoplay.
6. **Zoom:** from an office floor of about 150 desks down to one desk, one screen, one widget, one component and a snippet of code, with one sentence at each level. Controls: style, speed.

Visuals only, per the lab's working agreement: realistic invented content, live controls, no polish until a winner is picked.

## Build plan

All files live in `src/lab/workstation/`.

1. `shared/layout.ts`: scene size and the rectangle of every region.
2. `shared/data.ts`: invented customer, conversation, transactions, checklist, tasks and timeline.
3. `shared/parts.ts`: the annotated parts and their stories.
4. `shared/sketch.css` + `shared/sketch-filter.tsx`: the three styles and the wobble filter.
5. `shared/console.tsx`: the console, with props for the active tab, highlighted part, feature flags (for Time-lapse) and hooks for hover and click on parts.
6. `shared/scene.tsx`: a scaled scene frame around any version.
7. One folder per version (`memo/`, `playable/`, `xray/`, `exploded/`, `timelapse/`, `zoom/`), each a component plus its CSS.
8. `definition.ts`, `page.tsx`, and an entry in `src/lab/registry.ts`.
9. Check: `pnpm typecheck`, then look at every version in all three styles and at phone width.

## Round 2: technical drawing (2026-11-03)

Reaction to the six versions: too much, too cartoonish, out of step with the site's title page (the frosted sleeve with stamps: one quiet object, lots of space, IBM Plex Mono, three soft colours, barely any motion). The owner prefers the blueprint idea because it's more minimal and clear.

So the console is now drawn as a **technical drawing** at `/lab/drawing` (`src/lab/drawing/`), and the six sketch versions stay at `/lab/workstation` only for comparison:

- Precise SVG hairlines (non-scaling strokes), no wobble, no handwriting. Structure only: shapes stand in for content, with a few labels when detail is "labelled".
- Engineering-sheet furniture carries the story: numbered balloons with leader lines to a key, a revisions table (2022 to 2026 milestones), general notes (the overview, with "all data invented"), a title block, grid references and dimension lines. The platform library is a hatched foundation under the console, like a section drawing.
- Motion is minimal: hover a balloon, a part or a key row and the part takes a pale tint while its note opens in the key. Click pins it.
- Colours from the title page: paper `#f5f3ee` on `#e9e8e5`, lines in the Resume stamp's slate `#56699c`, the Projects coral `#f2735a` for the active callout.

Versions:

1. **Drawing sheet:** off-white paper, slate lines. Controls: line (slate, graphite, teal), detail (labelled, outline), grid.
2. **Cyanotype:** the same sheet as a blueprint, paper-white lines on blue. Controls: tone (slate, prussian, night), detail, grid.
3. **Axonometric:** the five layers (shell, chat, widgets, design system, platform library) stacked in a planometric view built from SVG transforms, labelled down the side; hovering lifts one layer and fades the rest. Controls: line, detail, spread.

The milestone years were checked against git history: React Aria arrived in the design system in 2024, and the widgets monorepo started in 2025.

## Round 3: a sheet from the folder (2026-11-03)

Reaction to the technical drawing: it looks like every AI-made site now (mono type, hairlines, title blocks, numbered callouts). The owner asked for something simple: the Workstation project is one paper sheet inside the title-page folder. You hover the sketches on the sheet, and plain text on the right describes each part, with a clean animation. Minimal, only a little stylised.

Built at `/lab/inside` (`src/lab/inside/`), reusing the console line drawing from `/lab/drawing` but none of its sheet furniture:

1. The folder from the title page (Showroom). Clicking the Projects stamp zooms into it.
2. Inside: three papers fan up out of the folder; the middle one is Workstation, the other two say "More soon".
3. Clicking it grows the paper into the full sheet (a FLIP animation from its place in the fan). On the sheet: the console sketch, plus three small sketches (Layers, Design system, 35 repos into one monorepo). Hovering anything fades the rest of the drawing and swaps the text on the right (plain Inter Tight, a short fade and rise). Hovering a tab label switches the widget. Click pins on touch.

Versions: **From the folder** (the whole flow) and **Sheet only** (lands on the sheet). Controls: line (graphite, ink, slate), detail (labelled, outline), speed.
