export type Point = { x: number; y: number };

type Press = {
  onTap: (at: Point) => void;
  onDragStart: () => void;
  onDrag: (across: number, down: number) => void;
  onDragEnd: () => void;
};

type Pressed = { pointer: number; start: Point; last: Point; isDragging: boolean };

const SMALLEST_DRAG = 4;

export function createPress(area: HTMLElement, { onTap, onDragStart, onDrag, onDragEnd }: Press) {
  let pressed: Pressed | null = null;

  function end(isTap: boolean) {
    if (pressed?.isDragging) {
      onDragEnd();
    } else if (pressed && isTap) {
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
    pressed = { pointer: event.pointerId, start: at, last: at, isDragging: false };
  });

  area.addEventListener("pointermove", (event) => {
    if (pressed?.pointer !== event.pointerId) {
      return;
    }

    const at = { x: event.clientX, y: event.clientY };
    const travelled = Math.hypot(at.x - pressed.start.x, at.y - pressed.start.y);

    if (!pressed.isDragging && travelled > SMALLEST_DRAG) {
      pressed.isDragging = true;
      onDragStart();
    }

    if (pressed.isDragging) {
      onDrag(at.x - pressed.last.x, at.y - pressed.last.y);
    }

    pressed.last = at;
  });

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
