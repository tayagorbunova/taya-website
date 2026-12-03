export const PAGES = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
] as const;

export const NOT_FOUND = { id: "not-found", label: "404" } as const;

export const SHEETS = [...PAGES, NOT_FOUND] as const;

type Page = (typeof PAGES)[number];

export type PageId = Page["id"];

export type Sheet = (typeof SHEETS)[number];

export type SheetId = Sheet["id"];

export function bookmarkColors(id: SheetId) {
  return `--fill: var(--color-surface-${id}); --ink: var(--color-text-${id})`;
}

export function isBookmarked(id: string | undefined): id is PageId {
  return PAGES.some((page) => page.id === id);
}
