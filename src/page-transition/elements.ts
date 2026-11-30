export const FOLDER = ".folder";
export const SCENE = ".scene";
export const CV = ".folder .sheet";
export const BOOKMARK = ".bookmark";
export const FOOTER = "footer";
export const PAGE = ".page";

export const root = document.documentElement;

export function find(selector: string) {
  return document.querySelector<HTMLElement>(selector)!;
}

export function pageOf(page: HTMLElement) {
  return page.dataset["page"];
}

export function isPullUp() {
  return getComputedStyle(root).getPropertyValue("--layout").trim() === "pull-up";
}
