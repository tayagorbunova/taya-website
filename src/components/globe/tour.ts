import type { Pose } from "./sphere";

type Stop = { id: string; pose: Pose };

type Turn = { from: Pose; to: Pose; elapsed: number };

type Tour = {
  stops: Stop[];
  start: number;
  turnSeconds: number;
  onMove: (pose: Pose) => void;
  onSelect: (step: number) => void;
};

const STAY_SECONDS = 1.5;
const LONGEST_FRAME = 0.25;
const STEEPEST = 80;

function shortestTurn(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

function easeInOut(share: number) {
  return share < 0.5 ? 4 * share ** 3 : 1 - (2 - 2 * share) ** 3 / 2;
}

function poseBetween(from: Pose, to: Pose, share: number): Pose {
  return {
    lon: from.lon + shortestTurn(from.lon, to.lon) * share,
    lat: from.lat + (to.lat - from.lat) * share,
  };
}

export function createTour({
  stops,
  start,
  turnSeconds: firstTurnSeconds,
  onMove,
  onSelect,
}: Tour) {
  let turnSeconds = firstTurnSeconds;
  let step = start;
  let pose = stops[start]!.pose;
  let turn: Turn | null = null;
  let stayed = 0;
  let isPlaying = true;
  let isWatched = false;
  let isHeld = false;
  let last: number | null = null;

  function turnTo(to: Pose) {
    turn = { from: pose, to, elapsed: 0 };
  }

  function turnToStop() {
    onSelect(step);
    turnTo(stops[step]!.pose);
  }

  function stepOf(id: string) {
    if (stops[step]!.id === id) {
      return step;
    }

    const after = [...stops.slice(step + 1), ...stops.slice(0, step + 1)];

    return stops.indexOf(after.find((stop) => stop.id === id)!);
  }

  function goTo(next: number) {
    step = next;
    turnToStop();
  }

  function goToNext() {
    goTo((step + 1) % stops.length);
  }

  function move(current: Turn, seconds: number) {
    current.elapsed += seconds;

    const share = turnSeconds > 0 ? Math.min(current.elapsed / turnSeconds, 1) : 1;

    pose = poseBetween(current.from, current.to, easeInOut(share));
    onMove(pose);

    if (share === 1) {
      turn = null;
      stayed = 0;
    }
  }

  function advance(seconds: number) {
    if (isHeld) {
      return;
    }

    if (turn) {
      move(turn, seconds);
    } else if (isPlaying && !isWatched) {
      stayed += seconds;

      if (stayed >= STAY_SECONDS) {
        goToNext();
      }
    }
  }

  return {
    tick(now: number) {
      const seconds = last === null ? 0 : (now - last) / 1000;

      last = now;
      advance(Math.min(seconds, LONGEST_FRAME));
    },

    rest() {
      last = null;
    },

    watch() {
      isWatched = true;
    },

    unwatch() {
      isWatched = false;

      if (isPlaying) {
        turnToStop();
      } else {
        onSelect(step);
      }
    },

    play() {
      isPlaying = true;
      goToNext();
    },

    pause() {
      isPlaying = false;
    },

    stepOf,

    goTo,

    choose(id: string) {
      goTo(stepOf(id));
    },

    still(isStill: boolean) {
      turnSeconds = isStill ? 0 : firstTurnSeconds;
    },

    hold() {
      isHeld = true;
      turn = null;
    },

    drag(across: number, down: number) {
      pose = {
        lon: pose.lon - across,
        lat: Math.min(Math.max(pose.lat + down, -STEEPEST), STEEPEST),
      };
      onMove(pose);
    },

    release() {
      isHeld = false;
    },

    get pose() {
      return pose;
    },

    get isTurning() {
      return turn !== null;
    },

    get step() {
      return step;
    },
  };
}
