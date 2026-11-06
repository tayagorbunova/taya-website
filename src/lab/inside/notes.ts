import { BACKSTAGE, OVERVIEW, findPart, type PartId } from "../workstation/shared/parts";

export type NoteId = PartId | "layers" | "monorepo";

export type Note = { title: string; lead: string; body: string[]; tags: string[] };

const platform = findPart("platform");
const panel = findPart("panel");
const releases = BACKSTAGE.find((item) => item.id === "releases")!;

const EXTRA: Record<"layers" | "monorepo", Note> = {
  layers: {
    title: "Layers",
    lead: "How every screen is put together.",
    body: [
      "A host app loads 40+ widgets at runtime. Each widget is its own package, built from the shared design system, with the platform library underneath: API clients, auth and permissions, forms, analytics and error tracking.",
      platform.story[1]!,
    ],
    tags: ["Micro-frontends", "TypeScript"],
  },
  monorepo: {
    title: "Monorepo",
    lead: "About 35 repos became one.",
    body: [panel.story[1]!, releases.text],
    tags: ["Monorepo", "Release automation"],
  },
};

export const INTRO = {
  title: OVERVIEW.title,
  where: OVERVIEW.where,
  body: OVERVIEW.lines,
  hint: "Hover any part of the sketch.",
};

export function noteFor(id: NoteId): Note {
  if (id === "layers" || id === "monorepo") {
    return EXTRA[id];
  }

  const part = findPart(id);

  return { title: part.title, lead: part.summary, body: part.story, tags: part.tags };
}
