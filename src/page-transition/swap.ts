import { swapFunctions } from "astro:transitions/client";
import { isBookmarked, SHEETS, type PageId } from "@/data/pages";
import { BOOKMARK, find, isPullUp, PAGE, PAGE_TEXT, pageOf, root, SCENE } from "./elements";
import { pathOf, pinsOf, stackPathOf } from "./path";
import { preloadedPage, preloadPages } from "./preload";
import { SETTLED } from "./settled";

const RIDERS = ["bookmarks", "links"];
const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)");

type Change = "opening" | "closing" | "forward" | "back";

let latest: ViewTransition | null = null;

function placeInStack(page: string) {
  return SHEETS.findIndex(({ id }) => id === page);
}

function changeBetween(from: string | undefined, to: string | undefined): Change | null {
  if (from === to) {
    return null;
  }

  if (from === undefined) {
    return "opening";
  }

  if (to === undefined) {
    return "closing";
  }

  return placeInStack(to) > placeInStack(from) ? "forward" : "back";
}

function changeTo(newDocument: Document) {
  return changeBetween(pageOf(root), pageOf(newDocument.documentElement));
}

function canMove() {
  return "ViewTransition" in window && !REDUCED_MOTION.matches;
}

function finishMoves(options?: GetAnimationsOptions) {
  for (const move of find(SCENE).getAnimations(options)) {
    move.finish();
  }
}

function markChange(change: Change | null) {
  if (change === null) {
    delete root.dataset["change"];
  } else {
    root.dataset["change"] = change;
  }
}

function prepare(newDocument: Document) {
  finishMoves({ subtree: true });
  latest = null;

  if (canMove()) {
    markChange(changeTo(newDocument));
  }
}

function bookmarkOf(page: PageId) {
  return find(`${BOOKMARK}[href="/${page}"]`);
}

function returnFocusFrom(page: string) {
  return isBookmarked(page) ? bookmarkOf(page) : find(BOOKMARK);
}

function focusPage(options: Pick<FocusOptions, "focusVisible">) {
  document.querySelector<HTMLElement>(PAGE_TEXT)?.focus({ ...options, preventScroll: true });
}

function swapRoot(newDocument: Document) {
  swapFunctions.deselectScripts(newDocument);
  swapFunctions.swapRootAttributes(newDocument);
  swapFunctions.swapHeadElements(newDocument);

  for (const announcer of document.querySelectorAll(".astro-route-announcer")) {
    announcer.remove();
  }
}

function swapPage(newDocument: Document) {
  const page = pageOf(root);

  for (const bookmark of document.querySelectorAll(BOOKMARK)) {
    bookmark.removeAttribute("aria-current");
  }

  if (isBookmarked(page)) {
    bookmarkOf(page).setAttribute("aria-current", "page");
  }

  document.querySelector(PAGE)?.remove();
  find("main").append(...newDocument.querySelectorAll(PAGE));
}

function setPath(path: Record<string, string>) {
  for (const [name, value] of Object.entries(path)) {
    root.style.setProperty(name, value);
  }
}

function clearPath() {
  root.removeAttribute("style");
}

function clear() {
  markChange(null);
  clearPath();
}

function move(change: Change, oldRect: DOMRect | undefined, transition: ViewTransition) {
  clearPath();

  if (change === "opening" || change === "closing") {
    setPath(pathOf(change, oldRect ?? find(PAGE).getBoundingClientRect()));

    transition.ready.then(
      () => {
        setPath(pinsOf(RIDERS));
      },
      () => undefined,
    );
  } else if (isPullUp()) {
    setPath(stackPathOf(find(PAGE).getBoundingClientRect()));
  }
}

function settleAfter(transition: ViewTransition) {
  latest = transition;

  void transition.finished.finally(() => {
    if (latest === transition) {
      clear();
      document.dispatchEvent(new Event(SETTLED));
    }
  });
}

if (import.meta.env.PROD) {
  preloadPages();
}

document.addEventListener("astro:before-preparation", (event) => {
  const load = event.loader;

  event.loader = async () => {
    const page = preloadedPage(event.to.pathname);

    if (page === undefined) {
      await load();
    } else {
      event.newDocument = page;
    }

    if (!event.signal.aborted && !event.defaultPrevented) {
      prepare(event.newDocument);
    }
  };
});

document.addEventListener("astro:before-swap", (event) => {
  const { newDocument, viewTransition } = event;
  const change = changeTo(newDocument);

  settleAfter(viewTransition);

  event.swap = () => {
    const from = pageOf(root);
    const oldPage = document.querySelector(PAGE);
    const oldRect = oldPage?.getBoundingClientRect();
    const isReading = oldPage?.contains(document.activeElement);
    const focusVisible = document.activeElement?.matches(":focus-visible") ?? false;

    finishMoves();
    swapRoot(newDocument);

    if (change === null) {
      return;
    }

    const isMoving = canMove() && viewTransition instanceof ViewTransition;

    if (isMoving) {
      markChange(change);
    }

    swapPage(newDocument);

    if (isMoving) {
      move(change, oldRect, viewTransition);
    }

    if (pageOf(root) !== undefined) {
      focusPage({ focusVisible });
    } else if (isReading && from !== undefined) {
      returnFocusFrom(from).focus();
    }
  };
});

focusPage({ focusVisible: false });
