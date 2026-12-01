import { useEffect, useState, type PointerEvent, type RefObject } from "react";

type Point = { x: number; y: number };

const STORAGE_KEY = "personal-site:lab-controls-position";
const SCREEN_MARGIN = 8;

function isPoint(value: unknown): value is Point {
  return (
    typeof value === "object" &&
    value !== null &&
    "x" in value &&
    "y" in value &&
    Number.isFinite(value.x) &&
    Number.isFinite(value.y)
  );
}

function readPosition(): Point | null {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");

    return isPoint(stored) ? stored : null;
  } catch {
    return null;
  }
}

function clamp(start: number, size: number, available: number) {
  return Math.max(SCREEN_MARGIN, Math.min(start, available - size - SCREEN_MARGIN));
}

function keepOnScreen(point: Point, element: HTMLElement): Point {
  return {
    x: clamp(point.x, element.offsetWidth, window.innerWidth),
    y: clamp(point.y, element.offsetHeight, window.innerHeight),
  };
}

export function useDraggable(ref: RefObject<HTMLElement | null>) {
  const [position, setPosition] = useState(readPosition);
  const [grabbedAt, setGrabbedAt] = useState<Point | null>(null);

  useEffect(() => {
    function handleResize() {
      const element = ref.current;

      if (element) {
        setPosition((current) => current && keepOnScreen(current, element));
      }
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [ref]);

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    const element = ref.current;
    const isOnButton = (event.target as Element).closest("button") !== null;

    if (!element || isOnButton || event.button !== 0) {
      return;
    }

    const rect = element.getBoundingClientRect();

    event.currentTarget.setPointerCapture(event.pointerId);
    setGrabbedAt({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const element = ref.current;

    if (element && grabbedAt) {
      setPosition(
        keepOnScreen({ x: event.clientX - grabbedAt.x, y: event.clientY - grabbedAt.y }, element),
      );
    }
  }

  function handleDragEnd() {
    if (grabbedAt && position) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(position));
    }

    setGrabbedAt(null);
  }

  return {
    style: position ? { left: position.x, top: position.y, right: "auto" } : {},
    handle: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handleDragEnd,
      onPointerCancel: handleDragEnd,
    },
  };
}
