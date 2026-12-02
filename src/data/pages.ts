export const PAGES = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
] as const;

export type Page = (typeof PAGES)[number];

export type PageId = Page["id"];
