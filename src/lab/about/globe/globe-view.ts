import type { StopId } from "../stops";
import { COORDINATES, TOUR } from "./coordinates";
import { createGrid, createLand, project, type Pose } from "./sphere";
import type { LonLat } from "./world";

export type GlobeLook = {
  size: number;
  tilt: number;
  gridStep: number;
  lineWidth: number;
  lineStrength: number;
  land: string;
  line: string;
};

type GlobeOptions = {
  canvas: HTMLCanvasElement;
  look: GlobeLook;
  turnSeconds: number;
  staySeconds: number;
  onPlace: (id: StopId, place: { x: number; y: number; depth: number }) => void;
  onSelect: (id: StopId) => void;
};

const SHARPNESS = 2;
const DRAG_DEGREES = 120;
const LONGEST_FRAME = 0.25;

function shortestTurn(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

function easeInOut(share: number) {
  return share < 0.5 ? 4 * share ** 3 : 1 - (2 - 2 * share) ** 3 / 2;
}

function resolveColour(canvas: HTMLCanvasElement, colour: string) {
  canvas.style.color = colour;

  return getComputedStyle(canvas).color;
}

function createPainter(canvas: HTMLCanvasElement, look: GlobeLook) {
  const pixels = look.size * SHARPNESS;
  const context = canvas.getContext("2d")!;
  const landColour = resolveColour(canvas, look.land);
  const lineColour = resolveColour(canvas, look.line);
  const landAt = createLand(pixels);
  const grid = createGrid(look.gridStep);

  canvas.width = pixels;
  canvas.height = pixels;

  return (pose: Pose) => {
    context.globalCompositeOperation = "source-over";
    context.globalAlpha = 1;
    context.putImageData(landAt(pose), 0, 0);

    context.globalCompositeOperation = "source-in";
    context.fillStyle = landColour;
    context.fillRect(0, 0, pixels, pixels);

    context.globalCompositeOperation = "source-over";
    context.globalAlpha = look.lineStrength / 100;
    context.strokeStyle = lineColour;
    context.lineWidth = look.lineWidth * SHARPNESS;
    context.stroke(grid(pose, pixels));
  };
}

export function startGlobe({
  canvas,
  look,
  turnSeconds,
  staySeconds,
  onPlace,
  onSelect,
}: GlobeOptions) {
  const paint = createPainter(canvas, look);
  const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const firstStep = isStill ? TOUR.length - 1 : 0;

  function poseAt(id: StopId): Pose {
    return { lon: COORDINATES[id][0], lat: look.tilt };
  }

  let pose = poseAt(TOUR[firstStep]!);
  let step = firstStep;
  let turn: { from: Pose; to: Pose; elapsed: number; isOnTour: boolean } | null = null;
  let stayed = 0;
  let isPaused = isStill;
  let isStopped = false;
  let isHeld = false;
  let last = performance.now();
  let frame = 0;

  function draw() {
    paint(pose);

    for (const [id, place] of Object.entries(COORDINATES) as [StopId, LonLat][]) {
      const { x, y, z } = project(place, pose);

      onPlace(id, { x: 50 + 50 * x, y: 50 - 50 * y, depth: z });
    }
  }

  function startTurn(id: StopId, options: { isOnTour: boolean }) {
    turn = {
      from: pose,
      to: poseAt(id),
      elapsed: isStill ? turnSeconds : 0,
      ...options,
    };
  }

  function moveAlong(seconds: number) {
    if (!turn) {
      return;
    }

    const { from, to } = turn;

    turn.elapsed += seconds;

    const share = Math.min(turn.elapsed / turnSeconds, 1);

    const eased = easeInOut(share);

    pose = {
      lon: from.lon + shortestTurn(from.lon, to.lon) * eased,
      lat: from.lat + (to.lat - from.lat) * eased,
    };

    if (share === 1) {
      turn = null;
      stayed = 0;
    }
  }

  function goToNextStop() {
    step = (step + 1) % TOUR.length;
    onSelect(TOUR[step]!);
    startTurn(TOUR[step]!, { isOnTour: true });
  }

  function moveOn(seconds: number) {
    if (isHeld || (isPaused && turn?.isOnTour)) {
      return;
    }

    if (turn) {
      moveAlong(seconds);
    } else if (!isPaused && !isStopped) {
      stayed += seconds;

      if (stayed >= staySeconds) {
        goToNextStop();
      }
    }
  }

  function tick(now: number) {
    const before = pose;

    moveOn(Math.min((now - last) / 1000, LONGEST_FRAME));
    last = now;

    if (pose !== before) {
      draw();
    }

    frame = requestAnimationFrame(tick);
  }

  draw();
  onSelect(TOUR[step]!);
  frame = requestAnimationFrame(tick);

  return {
    stop: () => cancelAnimationFrame(frame),
    turnTo: (id: StopId) => {
      step = TOUR.indexOf(id);
      startTurn(id, { isOnTour: false });
    },
    pause: () => {
      isPaused = true;
    },
    resume: () => {
      if (isStill) {
        return;
      }

      isPaused = false;

      if (!isStopped) {
        onSelect(TOUR[step]!);
        startTurn(TOUR[step]!, { isOnTour: true });
      }
    },
    stopTour: () => {
      isStopped = true;
    },
    startTour: () => {
      isStopped = false;
      goToNextStop();
    },
    hold: () => {
      isHeld = true;
      turn = null;
    },
    drag: (across: number, down: number) => {
      pose = {
        lon: pose.lon - (across / look.size) * DRAG_DEGREES,
        lat: Math.min(Math.max(pose.lat + (down / look.size) * DRAG_DEGREES, -80), 80),
      };
      draw();
    },
    release: () => {
      isHeld = false;
    },
  };
}
