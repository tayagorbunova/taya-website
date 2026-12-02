import { roundedPath } from "../rounded-path";
import { WORLD } from "./world";

export const MASK_WIDTH = 2048;
export const MASK_HEIGHT = 1024;

const DEGREE = MASK_WIDTH / 360;

export function landMask() {
  const canvas = document.createElement("canvas");

  canvas.width = MASK_WIDTH;
  canvas.height = MASK_HEIGHT;

  const context = canvas.getContext("2d")!;
  const path = WORLD.map((ring) =>
    roundedPath(
      ring.map(([lon, lat]) => [(lon + 180) * DEGREE, (90 - lat) * DEGREE]),
      100,
    ),
  ).join("");

  context.fill(new Path2D(path), "evenodd");

  const { data } = context.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT);

  return Uint8Array.from({ length: MASK_WIDTH * MASK_HEIGHT }, (_, index) => data[index * 4 + 3]!);
}
