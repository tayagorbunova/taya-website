export const FOLDER = "[data-folder]";
export const SCENE = "[data-scene]";
export const CV = "[data-cv]";
export const BOOKMARK = "[data-bookmark]";
export const PAGE = "[data-open-page]";
export const PAGE_TEXT = "[data-page-text]";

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
