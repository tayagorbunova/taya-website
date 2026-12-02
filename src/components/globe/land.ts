import { vectorOf, viewFrom, type LonLat, type Pose, type Vector } from "./sphere";
import { WORLD } from "./world";

export type Point = [x: number, y: number];

const CURVE_STEPS = 4;
const LONGEST_EDGE = 3;
const LONGEST_ARC = 0.05;

function between(from: LonLat, to: LonLat, share: number): LonLat {
  return [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share];
}

function curve(start: LonLat, corner: LonLat, end: LonLat) {
  const length =
    Math.hypot(corner[0] - start[0], corner[1] - start[1]) +
    Math.hypot(end[0] - corner[0], end[1] - corner[1]);
  const steps = Math.max(CURVE_STEPS, Math.ceil(length / LONGEST_EDGE));

  return Array.from({ length: steps }, (_, step) => {
    const share = step / steps;

    return between(between(start, corner, share), between(corner, end, share), share);
  });
}

function rounded(ring: LonLat[]) {
  return ring.flatMap((corner, index) => {
    const before = ring.at(index - 1)!;
    const after = ring[(index + 1) % ring.length]!;

    return curve(between(before, corner, 0.5), corner, between(corner, after, 0.5));
  });
}

const COASTS = WORLD.map((ring) => rounded(ring).map(vectorOf));

const LANDMARKS = [
  { vector: vectorOf([100, 63]), isLand: true },
  { vector: vectorOf([20, 22]), isLand: true },
  { vector: vectorOf([-100, 48]), isLand: true },
  { vector: vectorOf([133, -25]), isLand: true },
  { vector: vectorOf([85, -30]), isLand: false },
  { vector: vectorOf([-35, 25]), isLand: false },
  { vector: vectorOf([-150, 0]), isLand: false },
  { vector: vectorOf([-120, -45]), isLand: false },
  { vector: vectorOf([20, -52]), isLand: false },
];

function pointsBetween(from: number, to: number) {
  const turn = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  const steps = Math.ceil(Math.abs(turn) / LONGEST_ARC);

  return Array.from({ length: steps }, (_, step): Point => {
    const angle = from + (turn * step) / steps;

    return [Math.cos(angle), Math.sin(angle)];
  });
}

const RIM = [...pointsBetween(0, 3), ...pointsBetween(3, 6), ...pointsBetween(6, 2 * Math.PI)];

function onDisc(coast: Vector[]) {
  return coast.flatMap((vector, index) => {
    const before = coast.at(index - 1)!;

    if (vector.z >= 0) {
      return [[vector.x, -vector.y] as Point];
    }

    const angle = Math.atan2(-vector.y, vector.x);

    return [
      ...(before.z < 0 ? pointsBetween(Math.atan2(-before.y, before.x), angle) : []),
      [Math.cos(angle), Math.sin(angle)] as Point,
    ];
  });
}

function isInside([x, y]: Point, shape: Point[]) {
  let isIn = false;

  for (const [index, [toX, toY]] of shape.entries()) {
    const [fromX, fromY] = shape.at(index - 1)!;

    if (fromY > y !== toY > y && x < ((toX - fromX) * (y - fromY)) / (toY - fromY) + fromX) {
      isIn = !isIn;
    }
  }

  return isIn;
}

function isInverted(shapes: Point[][], view: (vector: Vector) => Vector) {
  const { place, isLand } = LANDMARKS.map((landmark) => ({
    place: view(landmark.vector),
    isLand: landmark.isLand,
  })).reduce((nearest, landmark) => (landmark.place.z > nearest.place.z ? landmark : nearest));

  const covering = shapes.filter((shape) => isInside([place.x, -place.y], shape));

  return (covering.length % 2 === 1) !== isLand;
}

export function landFrom(pose: Pose): Point[][] {
  const view = viewFrom(pose);
  const shapes = COASTS.map((coast) => onDisc(coast.map(view)));

  return isInverted(shapes, view) ? [...shapes, RIM] : shapes;
}
