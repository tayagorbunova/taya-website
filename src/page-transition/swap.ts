import { swapFunctions } from "astro:transitions/client";
import { PAGES } from "@/data/pages";
import { BOOKMARK, find, PAGE, pageOf, root, SCENE } from "./elements";
import { originOf, pathOf } from "./path";

const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)");

type Change = "opening" | "closing" | "forward" | "back";

let latest: ViewTransition | null = null;

function placeInStack(page: string) {
  return PAGES.findIndex(({ id }) => id === page);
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

function bookmarkOf(page: string) {
  return find(`${BOOKMARK}[href="/${page}"]`);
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

  if (page !== undefined) {
    bookmarkOf(page).setAttribute("aria-current", "page");
  }

  document.querySelector(PAGE)?.remove();
  find("main").append(...newDocument.querySelectorAll(PAGE));
}

function setPath(change: "opening" | "closing", page: DOMRect) {
  for (const [name, value] of Object.entries(pathOf(change, page))) {
    root.style.setProperty(name, value);
  }
}

function clear() {
  markChange(null);
  root.removeAttribute("style");
}

function move(change: Change, oldRect: DOMRect | undefined, transition: ViewTransition) {
  latest = transition;

  if (change === "opening" || change === "closing") {
    const page = oldRect ?? find(PAGE).getBoundingClientRect();

    setPath(change, page);

    transition.ready.then(
      () => {
        root.style.setProperty("--path-origin", originOf(page));
      },
      () => undefined,
    );
  }

  void transition.finished.finally(() => {
    if (latest === transition) {
      clear();
    }
  });
}

document.addEventListener("astro:before-preparation", (event) => {
  const load = event.loader;

  event.loader = async () => {
    await load();

    if (!event.signal.aborted && !event.defaultPrevented) {
      prepare(event.newDocument);
    }
  };
});

document.addEventListener("astro:before-swap", (event) => {
  const { newDocument, viewTransition } = event;
  const change = changeTo(newDocument);

  event.swap = () => {
    const from = pageOf(root);
    const oldPage = document.querySelector(PAGE);
    const oldRect = oldPage?.getBoundingClientRect();
    const isReading = oldPage?.contains(document.activeElement);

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

    const toFocus = pageOf(root) ?? from;

    if (isReading && toFocus !== undefined) {
      bookmarkOf(toFocus).focus();
    }
  };
});
