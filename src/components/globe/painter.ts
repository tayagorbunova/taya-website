import { gridFrom } from "./grid";
import { landFrom, type Point } from "./land";
import type { Pose } from "./sphere";

const LARGEST_DENSITY = 2;

function trace(path: Path2D, points: Point[], radius: number) {
  for (const [index, [x, y]] of points.entries()) {
    const place = [radius + x * radius, radius + y * radius] as const;

    if (index === 0) {
      path.moveTo(...place);
    } else {
      path.lineTo(...place);
    }
  }
}

export function createPainter(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d")!;

  return (pose: Pose) => {
    const density = Math.min(devicePixelRatio, LARGEST_DENSITY);
    const size = Math.round(canvas.clientWidth * density);
    const style = getComputedStyle(canvas);
    const land = new Path2D();
    const grid = new Path2D();

    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
    }

    for (const shape of landFrom(pose)) {
      trace(land, shape, size / 2);
      land.closePath();
    }

    for (const line of gridFrom(pose)) {
      trace(grid, line, size / 2);
    }

    context.clearRect(0, 0, size, size);
    context.fillStyle = style.getPropertyValue("--globe-land");
    context.fill(land, "evenodd");

    context.lineWidth = density;
    context.strokeStyle = style.getPropertyValue("--globe-line");
    context.stroke(grid);
  };
}
