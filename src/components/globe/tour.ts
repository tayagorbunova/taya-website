import type { Pose } from "./sphere";

type Stop = { id: string; pose: Pose };

type Turn = { kind: "turning"; from: Pose; to: Pose; elapsed: number };

type Place =
  | { kind: "stop"; stayed: number }
  | { kind: "held"; hasArrived: boolean }
  | { kind: "away"; hasArrived: boolean; stayed: number }
  | Turn;

type Rest = Extract<Place, { stayed: number }>;

type Tour = {
  stops: Stop[];
  start: number;
  turnSeconds: number;
  onMove: (pose: Pose) => void;
  onSelect: (step: number) => void;
  onFinish: () => void;
};

const STAY_SECONDS = 1.5;
const AWAY_SECONDS = 4;
const ROUNDS = 2;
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
  onFinish,
}: Tour) {
  let turnSeconds = firstTurnSeconds;
  let step = start;
  let pose = stops[start]!.pose;
  let place: Place = { kind: "stop", stayed: 0 };
  let isPlaying = true;
  let roundsLeft = ROUNDS;
  let isWatched = false;
  let last: number | null = null;

  function turnToStop() {
    onSelect(step);
    place = { kind: "turning", from: pose, to: stops[step]!.pose, elapsed: 0 };
  }

  function hasArrived() {
    if (place.kind === "stop") {
      return true;
    }

    if (place.kind === "turning") {
      return false;
    }

    return place.hasArrived;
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

  function carryOn() {
    if (step === stops.length - 1) {
      roundsLeft -= 1;
    }

    if (roundsLeft === 0) {
      isPlaying = false;
      onFinish();
    } else {
      goToNext();
    }
  }

  function move(turn: Turn, seconds: number) {
    turn.elapsed += seconds;

    const share = turnSeconds > 0 ? Math.min(turn.elapsed / turnSeconds, 1) : 1;

    pose = poseBetween(turn.from, turn.to, easeInOut(share));
    onMove(pose);

    if (share === 1) {
      place = { kind: "stop", stayed: 0 };
    }
  }

  function stay(rest: Rest, seconds: number) {
    if (!isPlaying || isWatched) {
      return;
    }

    rest.stayed += seconds;

    if (rest.kind === "stop" && rest.stayed >= STAY_SECONDS) {
      carryOn();
    } else if (rest.kind === "away" && rest.stayed >= AWAY_SECONDS) {
      if (rest.hasArrived) {
        carryOn();
      } else {
        turnToStop();
      }
    }
  }

  function advance(seconds: number) {
    if (place.kind === "turning") {
      move(place, seconds);
    } else if (place.kind !== "held") {
      stay(place, seconds);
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

      if (isPlaying && (place.kind === "stop" || place.kind === "turning")) {
        turnToStop();
      } else {
        onSelect(step);
      }
    },

    play() {
      isPlaying = true;
      roundsLeft = ROUNDS;

      if (hasArrived()) {
        goToNext();
      } else {
        turnToStop();
      }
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
      place = { kind: "held", hasArrived: hasArrived() };
    },

    drag(across: number, down: number) {
      pose = {
        lon: pose.lon - across,
        lat: Math.min(Math.max(pose.lat + down, -STEEPEST), STEEPEST),
      };
      onMove(pose);
    },

    release() {
      if (place.kind === "held") {
        place = { kind: "away", hasArrived: place.hasArrived, stayed: 0 };
      }
    },

    get pose() {
      return pose;
    },

    get isPlaying() {
      return isPlaying;
    },

    get isTurning() {
      return place.kind === "turning";
    },

    get step() {
      return step;
    },
  };
}
