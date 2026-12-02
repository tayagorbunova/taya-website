import { createPainter } from "./painter";
import { poseAt } from "./pose";
import { createPress, type Point } from "./press";
import { vectorOf, viewFrom, type LonLat, type Pose } from "./sphere";
import { createTour } from "./tour";

type Town = { id: string; dot: HTMLElement; label: HTMLElement; place: LonLat };

const TURN_SECONDS = 0.6;
const DRAG_DEGREES = 120;
const HORIZON = 0.05;
const TAP_REACH = 22;
const HOVER_REACH = 10;

function find<T extends Element>(globe: HTMLElement, selector: string) {
  return globe.querySelector<T>(selector)!;
}

function readTowns(globe: HTMLElement) {
  return [...globe.querySelectorAll<HTMLElement>(".dot")].map((dot): Town => {
    const id = dot.dataset["town"]!;

    return {
      id,
      dot,
      label: find<HTMLElement>(globe, `.town[data-town="${id}"]`),
      place: [Number(dot.dataset["lon"]), Number(dot.dataset["lat"])],
    };
  });
}

function distanceTo({ dot }: Town, at: Point) {
  const { x, y, width, height } = dot.getBoundingClientRect();

  return Math.hypot(x + width / 2 - at.x, y + height / 2 - at.y);
}

function nearestTown(towns: Town[], at: Point, reach: number) {
  return towns
    .filter(({ dot }) => !dot.hasAttribute("data-behind"))
    .map((town) => ({ town, distance: distanceTo(town, at) }))
    .filter(({ distance }) => distance <= reach)
    .sort((a, b) => a.distance - b.distance)[0]?.town;
}

export function startGlobe(globe: HTMLElement) {
  const ball = find<HTMLElement>(globe, ".ball");
  const canvas = find<HTMLCanvasElement>(globe, "canvas");
  const play = find<HTMLButtonElement>(globe, ".play");
  const towns = readTowns(globe);
  const route = globe.dataset["route"]!.split(" ");
  const paint = createPainter(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const isStill = motion.matches;
  const stopping = new AbortController();

  let frame = 0;
  let density = devicePixelRatio;
  let isHovered = ball.matches(":hover");
  let isFocused = false;
  let pointer = { x: 0, y: 0 };

  function townOf(id: string | undefined) {
    return towns.find((town) => town.id === id);
  }

  function draw(pose: Pose) {
    const view = viewFrom(pose);

    paint(pose);

    for (const { dot, place } of towns) {
      const { x, y, z } = view(vectorOf(place));

      dot.style.setProperty("--x", String(x));
      dot.style.setProperty("--y", String(-y));
      dot.toggleAttribute("data-behind", z < HORIZON);
    }
  }

  function select(id: string) {
    for (const town of towns) {
      const isSelected = town.id === id;

      town.dot.setAttribute("aria-pressed", String(isSelected));
      town.label.toggleAttribute("data-selected", isSelected);
    }
  }

  const tour = createTour({
    stops: route.map((id) => ({ id, pose: poseAt(townOf(id)!.place) })),
    start: isStill ? route.length - 1 : 0,
    turnSeconds: isStill ? 0 : TURN_SECONDS,
    onMove: draw,
    onSelect: select,
  });

  function choose(id: string) {
    select(id);
    tour.choose(id);
  }

  const press = createPress(ball, {
    onTap: (at) => {
      const town = nearestTown(towns, at, TAP_REACH);

      if (town) {
        choose(town.id);
      }
    },
    onDragStart: () => tour.hold(),
    onDrag: (across, down) => {
      const scale = DRAG_DEGREES / canvas.clientWidth;

      tour.drag(across * scale, down * scale);
    },
    onDragEnd: () => tour.release(),
  });

  function updateWatching(change: () => void) {
    const wasWatched = isHovered || isFocused;

    change();

    const isWatched = isHovered || isFocused;

    if (isWatched && !wasWatched) {
      tour.watch();
    } else if (!isWatched && wasWatched) {
      tour.unwatch();
    }
  }

  function handleHover(event: PointerEvent) {
    const hasMoved = event.clientX !== pointer.x || event.clientY !== pointer.y;

    pointer = { x: event.clientX, y: event.clientY };

    if (event.pointerType !== "mouse" || !hasMoved || press.isPressed || tour.isTurning) {
      return;
    }

    const town = nearestTown(towns, pointer, HOVER_REACH);

    if (town) {
      select(town.id);
    }
  }

  function handleKey(event: MouseEvent) {
    const town = townOf((event.target as HTMLElement).dataset["town"]);

    if (event.detail === 0 && town) {
      choose(town.id);
    }
  }

  function handleFocus(event: FocusEvent) {
    const dot = event.target as HTMLElement;

    if (dot.matches(":focus-visible")) {
      updateWatching(() => {
        isFocused = true;
      });
      choose(dot.dataset["town"]!);
    }
  }

  function showPlaying(isPlaying: boolean) {
    play.dataset["state"] = isPlaying ? "playing" : "paused";
    play.setAttribute("aria-label", isPlaying ? "Pause the globe" : "Play the globe");
  }

  function togglePlay() {
    const isPlaying = play.dataset["state"] === "playing";

    if (isPlaying) {
      tour.pause();
    } else {
      tour.play();
    }

    showPlaying(!isPlaying);
  }

  function keepStill(isStill: boolean) {
    tour.still(isStill);

    if (isStill) {
      tour.pause();
      showPlaying(false);
      choose(route.at(-1)!);
    }
  }

  function tick(now: number) {
    tour.tick(now);

    if (devicePixelRatio !== density) {
      density = devicePixelRatio;
      draw(tour.pose);
    }

    frame = requestAnimationFrame(tick);
  }

  function rest() {
    cancelAnimationFrame(frame);
    tour.rest();
  }

  ball.addEventListener("pointerenter", () =>
    updateWatching(() => {
      isHovered = true;
    }),
  );
  ball.addEventListener("pointerleave", () => {
    updateWatching(() => {
      isHovered = false;
    });
    select(tour.current);
  });
  ball.addEventListener("pointermove", handleHover);
  ball.addEventListener("click", handleKey);
  ball.addEventListener("focusin", handleFocus);
  ball.addEventListener("focusout", () =>
    updateWatching(() => {
      isFocused = false;
    }),
  );
  play.addEventListener("click", togglePlay);
  motion.addEventListener("change", () => keepStill(motion.matches), { signal: stopping.signal });

  const resizing = new ResizeObserver(() => draw(tour.pose));
  const showing = new IntersectionObserver((entries) => {
    rest();

    if (entries.at(-1)!.isIntersecting) {
      frame = requestAnimationFrame(tick);
    }
  });

  resizing.observe(canvas);
  showing.observe(ball);

  if (isHovered) {
    tour.watch();
  }

  if (isStill) {
    keepStill(true);
  }

  globe.dataset["state"] = "running";

  return () => {
    rest();
    resizing.disconnect();
    showing.disconnect();
    stopping.abort();
  };
}
