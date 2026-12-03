export type Point = { x: number; y: number };

type Press = {
  onTap: (at: Point) => void;
  onDragStart: () => void;
  onDrag: (across: number, down: number) => void;
  onDragEnd: () => void;
};

type Pressed = {
  pointer: number;
  start: Point;
  last: Point;
  motion: "still" | "moved" | "dragging";
};

const SMALLEST_DRAG = 4;

export function createPress(area: HTMLElement, { onTap, onDragStart, onDrag, onDragEnd }: Press) {
  let pressed: Pressed | null = null;

  function end(isTap: boolean) {
    if (pressed?.motion === "dragging") {
      onDragEnd();
    } else if (pressed?.motion === "still" && isTap) {
      onTap(pressed.start);
    }

    pressed = null;
  }

  area.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || pressed !== null) {
      return;
    }

    const at = { x: event.clientX, y: event.clientY };

    area.setPointerCapture(event.pointerId);
    pressed = { pointer: event.pointerId, start: at, last: at, motion: "still" };
  });

  area.addEventListener("pointermove", (event) => {
    if (pressed?.pointer !== event.pointerId) {
      return;
    }

    const at = { x: event.clientX, y: event.clientY };
    const across = Math.abs(at.x - pressed.start.x);
    const down = Math.abs(at.y - pressed.start.y);

    if (pressed.motion !== "dragging" && Math.hypot(across, down) > SMALLEST_DRAG) {
      if (event.pointerType !== "mouse" && down > across) {
        pressed.motion = "moved";
      } else {
        pressed.motion = "dragging";
        onDragStart();
      }
    }

    if (pressed.motion === "dragging") {
      onDrag(at.x - pressed.last.x, at.y - pressed.last.y);
    }

    pressed.last = at;
  });

  area.addEventListener(
    "touchmove",
    (event) => {
      if (pressed?.motion === "dragging" && event.touches.length === 1) {
        event.preventDefault();
      }
    },
    { passive: false },
  );

  area.addEventListener("pointerup", (event) => {
    if (pressed?.pointer === event.pointerId) {
      end(true);
    }
  });

  for (const ending of ["pointercancel", "lostpointercapture"] as const) {
    area.addEventListener(ending, (event) => {
      if (pressed?.pointer === event.pointerId) {
        end(false);
      }
    });
  }

  return {
    get isPressed() {
      return pressed !== null;
    },
  };
}
