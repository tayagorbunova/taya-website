export const PAGES = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "projects", label: "Projects" },
] as const;

export type Page = (typeof PAGES)[number];

export type PageId = Page["id"];
