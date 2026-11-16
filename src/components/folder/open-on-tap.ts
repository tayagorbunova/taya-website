export function openOnTap(folder: HTMLElement) {
  function handlePointerDown(event: PointerEvent) {
    folder.toggleAttribute("data-touch", event.pointerType !== "mouse");
  }

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType === "mouse") {
      folder.removeAttribute("data-touch");
      folder.removeAttribute("data-open");
    }
  }

  function handleClick(event: MouseEvent) {
    const isKeyboard = event.detail === 0;

    if (isKeyboard || !folder.hasAttribute("data-touch")) {
      return;
    }

    const isOpen = folder.hasAttribute("data-open");
    const isBookmark = event.target instanceof Element && event.target.closest("a") !== null;

    if (isOpen && isBookmark) {
      return;
    }

    event.preventDefault();
    folder.toggleAttribute("data-open", !isOpen);
  }

  folder.addEventListener("pointerdown", handlePointerDown);
  folder.addEventListener("pointermove", handlePointerMove);
  folder.addEventListener("click", handleClick);

  return () => {
    folder.removeEventListener("pointerdown", handlePointerDown);
    folder.removeEventListener("pointermove", handlePointerMove);
    folder.removeEventListener("click", handleClick);
  };
}
