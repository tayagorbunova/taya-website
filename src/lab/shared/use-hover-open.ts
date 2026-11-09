import { useRef, useState, type PointerEvent } from "react";

// Mouse opens on hover; touch toggles on tap.
export function useHoverOpen() {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const pointerType = useRef("mouse");

  return {
    isOpen: isHovered || isPinned,
    handlers: {
      onPointerDown: (event: PointerEvent) => {
        pointerType.current = event.pointerType;
      },
      onPointerMove: (event: PointerEvent) => {
        if (event.pointerType === "mouse") {
          setIsHovered(true);
        }
      },
      onPointerLeave: (event: PointerEvent) => {
        if (event.pointerType === "mouse") {
          setIsHovered(false);
        }
      },
      onClick: () => {
        if (pointerType.current === "mouse") {
          setIsHovered(true);
        } else {
          setIsPinned((pinned) => !pinned);
        }
      },
    },
  };
}
