import type { Rect } from "../shared/layout";

// The viewport every level is framed in, and the size every nested scene is drawn at
export const VIEW = { width: 1200, height: 720 };

// A camera maps world points to the viewport: screen = s * world + (x, y)
export type Cam = { s: number; x: number; y: number };

// A nested scene's placement inside its parent: parent = s * local + (x, y)
export type Place = Cam;

export const IDENTITY: Cam = { s: 1, x: 0, y: 0 };

// The camera that fits a rect in the viewport, centred, with some room around it
export function frame(rect: Rect, pad = 0): Cam {
  const s = Math.min((VIEW.width - pad * 2) / rect.w, (VIEW.height - pad * 2) / rect.h);

  return {
    s,
    x: VIEW.width / 2 - s * (rect.x + rect.w / 2),
    y: VIEW.height / 2 - s * (rect.y + rect.h / 2),
  };
}

// Camera after a placement: what a nested scene's own root needs to look right
export function compose(cam: Cam, place: Place): Cam {
  return { s: cam.s * place.s, x: cam.s * place.x + cam.x, y: cam.s * place.y + cam.y };
}

// A rect in a nested scene, in its parent's coordinates
export function placeRect(place: Place, rect: Rect): Rect {
  return {
    x: place.x + place.s * rect.x,
    y: place.y + place.s * rect.y,
    w: rect.w * place.s,
    h: rect.h * place.s,
  };
}

export function toCss({ s, x, y }: Cam) {
  return `translate(${x}px, ${y}px) scale(${s})`;
}

// The path between two cameras. Scale moves in log space (each doubling takes the same time),
// around the one point that stays put on screen, so a zoom 30× deep never feels like a lurch.
export function zoomPath(from: Cam, to: Cam) {
  const ratio = to.s / from.s;

  if (Math.abs(ratio - 1) < 1e-6) {
    return (t: number): Cam => ({
      s: from.s,
      x: from.x + (to.x - from.x) * t,
      y: from.y + (to.y - from.y) * t,
    });
  }

  // The fixed point, in world coordinates, and where it sits on screen
  const px = (from.x - to.x) / (to.s - from.s);
  const py = (from.y - to.y) / (to.s - from.s);
  const qx = from.s * px + from.x;
  const qy = from.s * py + from.y;

  return (t: number): Cam => {
    const s = from.s * Math.pow(ratio, t);

    return { s, x: qx - s * px, y: qy - s * py };
  };
}

export function easeInOut(u: number) {
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}
