import type { Point } from "./land";
import { vectorOf, viewFrom, type LonLat, type Pose } from "./sphere";

const STEP = 20;
const DETAIL = 4;

const MERIDIANS = Array.from({ length: 360 / STEP }, (_, line) =>
  Array.from({ length: 180 / DETAIL + 1 }, (_, step): LonLat => [line * STEP, step * DETAIL - 90]),
);

const PARALLELS = Array.from({ length: 180 / STEP - 1 }, (_, line) =>
  Array.from({ length: 360 / DETAIL + 1 }, (_, step): LonLat => [
    step * DETAIL,
    (line + 1) * STEP - 90,
  ]),
);

const LINES = [...MERIDIANS, ...PARALLELS].map((line) => line.map(vectorOf));

export function gridFrom(pose: Pose): Point[][] {
  const view = viewFrom(pose);
  const lines: Point[][] = [];

  for (const line of LINES) {
    let visible: Point[] = [];

    for (const { x, y, z } of line.map(view)) {
      if (z >= 0) {
        visible.push([x, -y]);
      } else if (visible.length > 0) {
        lines.push(visible);
        visible = [];
      }
    }

    if (visible.length > 0) {
      lines.push(visible);
    }
  }

  return lines;
}
