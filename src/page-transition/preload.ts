import { PAGES } from "@/data/pages";
import { HOME, trim } from "./paths";

const sources = new Map<string, string>();

async function preload(path: string) {
  const response = await fetch(path, { priority: "low" });

  if (response.ok) {
    sources.set(trim(path), await response.text());
  }
}

export function preloadPages() {
  for (const path of [HOME, ...PAGES.map(({ id }) => `/${id}`)]) {
    preload(path).catch(() => undefined);
  }
}

export function preloadedPage(path: string) {
  const source = sources.get(trim(path));

  return source === undefined ? undefined : new DOMParser().parseFromString(source, "text/html");
}
