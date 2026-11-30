import { navigate } from "astro:transitions/client";
import { PAGES } from "@/data/pages";
import { FOLDER, isPullUp, PAGE, pageOf, root } from "./elements";

const HOME = "/";
const FIRST_PAGE = `/${PAGES[0].id}`;

function trim(path: string) {
  return path.replace(/\/$/, "");
}

let destination = trim(location.pathname);
let heldOutside = false;

function goTo(path: string) {
  if (trim(path) !== destination) {
    void navigate(path);
  }
}

function isPlainClick(event: MouseEvent) {
  return !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function isCurrent(link: HTMLAnchorElement) {
  return link.origin === location.origin && trim(link.pathname) === destination;
}

function isOverPage(event: MouseEvent) {
  const page = document.querySelector(PAGE)?.getBoundingClientRect();

  return (
    page !== undefined &&
    event.clientX >= page.left &&
    event.clientX <= page.right &&
    event.clientY >= page.top &&
    event.clientY <= page.bottom
  );
}

function isOutside(event: MouseEvent) {
  const target = event.target as Element;

  return target !== root && target.closest(`${FOLDER}, a`) === null && !isOverPage(event);
}

document.addEventListener("astro:before-preparation", (event) => {
  destination = trim(event.to.pathname);
});

document.addEventListener("pointerdown", (event) => {
  heldOutside = isOutside(event);
});

document.addEventListener("pointerup", (event) => {
  heldOutside &&= isOutside(event);
});

document.addEventListener(
  "click",
  (event) => {
    const link = (event.target as Element).closest("a");

    if (link !== null && isPlainClick(event) && isCurrent(link)) {
      event.preventDefault();
    }
  },
  { capture: true },
);

document.addEventListener("click", (event) => {
  const target = event.target as Element;

  const isRepeat = event.detail > 1;

  if (isRepeat || target.closest("a") !== null) {
    return;
  }

  if (target.closest(`${FOLDER} > *`) !== null) {
    goTo(isPullUp() && pageOf(root) !== undefined ? HOME : FIRST_PAGE);
  } else if (heldOutside && isOutside(event)) {
    goTo(HOME);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    goTo(HOME);
  }
});
