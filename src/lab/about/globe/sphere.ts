import { landMask, MASK_HEIGHT, MASK_WIDTH } from "./land-mask";
import type { LonLat } from "./world";

export type Vector = { x: number; y: number; z: number };

export type Pose = { lon: number; lat: number };

const RADIANS = Math.PI / 180;

let mask: Uint8Array | null = null;

export function project([lon, lat]: LonLat, pose: Pose): Vector {
  const turn = (lon - pose.lon) * RADIANS;
  const tilt = pose.lat * RADIANS;
  const up = Math.sin(lat * RADIANS);
  const out = Math.cos(lat * RADIANS);

  return {
    x: out * Math.sin(turn),
    y: up * Math.cos(tilt) - out * Math.cos(turn) * Math.sin(tilt),
    z: up * Math.sin(tilt) + out * Math.cos(turn) * Math.cos(tilt),
  };
}

function coverageAt(land: Uint8Array, column: number, row: number) {
  const left = Math.floor(column);
  const top = Math.min(Math.max(Math.floor(row), 0), MASK_HEIGHT - 2);
  const across = column - left;
  const down = Math.min(Math.max(row - top, 0), 1);
  const a = (((left % MASK_WIDTH) + MASK_WIDTH) % MASK_WIDTH) + top * MASK_WIDTH;
  const b = ((((left + 1) % MASK_WIDTH) + MASK_WIDTH) % MASK_WIDTH) + top * MASK_WIDTH;
  const upper = land[a]! * (1 - across) + land[b]! * across;
  const lower = land[a + MASK_WIDTH]! * (1 - across) + land[b + MASK_WIDTH]! * across;

  return upper * (1 - down) + lower * down;
}

function discPoints(pixels: number) {
  const points: number[] = [];

  for (let row = 0; row < pixels; row += 1) {
    for (let column = 0; column < pixels; column += 1) {
      const x = ((column + 0.5) / pixels) * 2 - 1;
      const y = 1 - ((row + 0.5) / pixels) * 2;
      const flat = x * x + y * y;

      if (flat < 1) {
        points.push((row * pixels + column) * 4 + 3, x, y, Math.sqrt(1 - flat));
      }
    }
  }

  return Float32Array.from(points);
}

export function createLand(pixels: number) {
  const land = (mask ??= landMask());
  const image = new ImageData(pixels, pixels);
  const points = discPoints(pixels);
  const columns = new Float32Array(points.length / 4);
  const rows = new Float32Array(points.length / 4);

  let shapedFor = Number.NaN;

  function shape(lat: number) {
    const sin = Math.sin(lat * RADIANS);
    const cos = Math.cos(lat * RADIANS);

    for (let index = 0; index < columns.length; index += 1) {
      const x = points[index * 4 + 1]!;
      const y = points[index * 4 + 2]!;
      const z = points[index * 4 + 3]!;

      columns[index] = (Math.atan2(x, z * cos - y * sin) / (2 * Math.PI) + 0.5) * MASK_WIDTH;
      rows[index] = (0.5 - Math.asin(z * sin + y * cos) / Math.PI) * MASK_HEIGHT - 0.5;
    }

    shapedFor = lat;
  }

  return (pose: Pose) => {
    if (shapedFor !== pose.lat) {
      shape(pose.lat);
    }

    const turned = (pose.lon / 360) * MASK_WIDTH;

    for (let index = 0; index < columns.length; index += 1) {
      image.data[points[index * 4]!] = coverageAt(land, columns[index]! + turned, rows[index]!);
    }

    return image;
  };
}

function gridLines(step: number) {
  const lines: LonLat[][] = [];

  for (let lon = -180; lon < 180; lon += step) {
    lines.push(Array.from({ length: 46 }, (_, index) => [lon, -90 + index * 4]));
  }

  for (let lat = step - 90; lat < 90; lat += step) {
    lines.push(Array.from({ length: 91 }, (_, index) => [-180 + index * 4, lat]));
  }

  return lines;
}

export function createGrid(step: number) {
  const lines = gridLines(step);

  return (pose: Pose, pixels: number) => {
    const path = new Path2D();
    const middle = pixels / 2;

    for (const line of lines) {
      let isDrawing = false;

      for (const place of line) {
        const { x, y, z } = project(place, pose);

        if (z >= 0 && isDrawing) {
          path.lineTo(middle + x * middle, middle - y * middle);
        } else if (z >= 0) {
          path.moveTo(middle + x * middle, middle - y * middle);
        }

        isDrawing = z >= 0;
      }
    }

    return path;
  };
}
