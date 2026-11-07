import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import type { VersionProps } from "../../version-props";
import { Console } from "../shared/console";
import { REGIONS, SCENE, type Rect } from "../shared/layout";
import { OVERVIEW, findPart } from "../shared/parts";
import { Fit, SketchPage } from "../shared/sketch";
import {
  IDENTITY,
  VIEW,
  compose,
  easeInOut,
  frame,
  placeRect,
  toCss,
  zoomPath,
  type Cam,
  type Place,
} from "./camera";
import { BOX, CODE_SLOT, COMPONENT_RATIO, Code, Component } from "./component";
import { Desk, SCREEN } from "./desk";
import { Floor, MY_DESK } from "./floor";
import "./zoom.css";

// The caption strip under the viewport
const STRIP_H = 92;
const GAP = 16;

type Level = { name: string; tag: string; line: string; hint: string };

const LEVELS: Level[] = [
  {
    name: "Floor",
    tag: OVERVIEW.where,
    line: "About 150 people in support, compliance and payments spent their working day in one console.",
    hint: "one desk",
  },
  {
    name: "Desk",
    tag: "a compliance desk",
    line: "On every screen, a real-time chat on the left and 40+ widgets on the right.",
    hint: "the screen",
  },
  { name: "Screen", tag: findPart("shell").pkg, line: OVERVIEW.lines[2]!, hint: "one widget" },
  {
    name: "Widget",
    tag: findPart("compliance").pkg,
    line: "The business review compliance agents work through. I owned it and kept evolving it as the process changed.",
    hint: "one checkbox",
  },
  {
    name: "Component",
    tag: findPart("design-system").pkg,
    line: "Every control comes from the design system I rebuilt on React Aria, so it works with a keyboard and a screen reader by default.",
    hint: "its code",
  },
  {
    name: "Code",
    tag: "checkbox.tsx",
    line: "And down here, the code: new component APIs and interaction tests, adopted across 20+ codebases.",
    hint: "",
  },
];

const LAST = LEVELS.length - 1;

// The console's layout depends on the look's font, so the widget and its checkbox are measured
type Measured = { panel: Rect; row: Rect; box: { x: number; y: number } };

const FALLBACK: Measured = {
  panel: { x: REGIONS.tabs.x, y: REGIONS.tabs.y, w: REGIONS.tabs.w, h: 420 },
  row: { x: 544, y: 300, w: 552, h: 42 },
  box: { x: 565, y: 321 },
};

// Layout offsets ignore transforms, so this works however deep the console is nested
function offsetWithin(element: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;

  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }

  return { x, y };
}

function measure(root: HTMLElement): Measured {
  const list = root.querySelector<HTMLElement>(".wsk-compliance .wsk-list");
  // "Proof of address", the first one still to review
  const row = root.querySelectorAll<HTMLElement>(".wsk-compliance .wsk-check-row")[3];
  const box = row?.querySelector<HTMLElement>(".wsk-checkbox");

  if (!list || !row || !box) {
    return FALLBACK;
  }

  const listAt = offsetWithin(list, root);
  const rowAt = offsetWithin(row, root);
  const boxAt = offsetWithin(box, root);
  const top = REGIONS.tabs.y;

  return {
    panel: {
      x: REGIONS.tabs.x,
      y: top,
      w: REGIONS.tabs.w,
      h: listAt.y + list.offsetHeight + 20 - top,
    },
    row: { x: rowAt.x, y: rowAt.y, w: row.offsetWidth, h: row.offsetHeight },
    box: { x: boxAt.x + box.offsetWidth / 2, y: boxAt.y + box.offsetHeight / 2 },
  };
}

function useMeasured(consoleRef: RefObject<HTMLElement | null>, look: string) {
  const [measured, setMeasured] = useState(FALLBACK);

  useLayoutEffect(() => {
    const root = consoleRef.current;
    let cancelled = false;

    if (!root) {
      return;
    }

    const update = () => {
      if (!cancelled) {
        setMeasured(measure(root));
      }
    };
    const observer = new ResizeObserver(update);
    const list = root.querySelector(".wsk-compliance .wsk-list");

    update();
    void document.fonts.ready.then(update);

    if (list) {
      observer.observe(list);
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [consoleRef, look]);

  return measured;
}

const DESK_PLACE: Place = { s: MY_DESK.w / VIEW.width, x: MY_DESK.x, y: MY_DESK.y };
const SCREEN_PLACE: Place = { s: SCREEN.w / SCENE.width, x: SCREEN.x, y: SCREEN.y };
const CODE_PLACE: Place = { s: CODE_SLOT.w / VIEW.width, x: CODE_SLOT.x, y: CODE_SLOT.y };

// Every level's frame and click target, in floor coordinates.
// Two roots: the floor (which holds the desk, which holds the console) and the component (which holds
// the code). The component root sits over the console's checkbox but is drawn on its own, so the floor
// is never asked to render thousands of times its size.
function geometry(measured: Measured) {
  const screen = compose(DESK_PLACE, SCREEN_PLACE);
  const consoleRect = placeRect(screen, { x: 0, y: 0, w: SCENE.width, h: SCENE.height });
  const slotW = VIEW.width / COMPONENT_RATIO;
  const slot: Rect = {
    x: measured.box.x - BOX.x / COMPONENT_RATIO,
    y: measured.box.y - BOX.y / COMPONENT_RATIO,
    w: slotW,
    h: (slotW * VIEW.height) / VIEW.width,
  };
  const component = compose(screen, { s: slotW / VIEW.width, x: slot.x, y: slot.y });
  const panel = placeRect(screen, measured.panel);
  const box: Rect = { x: BOX.x - 62, y: BOX.y - 62, w: 124, h: 124 };

  const frames: Cam[] = [
    frame({ x: 0, y: 0, w: VIEW.width, h: VIEW.height }),
    frame(MY_DESK),
    frame(consoleRect, 22),
    frame(panel, 26),
    frame(placeRect(screen, slot)),
    frame(placeRect(component, CODE_SLOT)),
  ];

  // What to click at each level to go one deeper
  const hints: Rect[] = [
    MY_DESK,
    consoleRect,
    panel,
    placeRect(screen, measured.row),
    placeRect(component, box),
  ];

  return { frames, hints, component };
}

function onScreen(cam: Cam, rect: Rect): Rect {
  return {
    x: cam.s * rect.x + cam.x,
    y: cam.s * rect.y + cam.y,
    w: rect.w * cam.s,
    h: rect.h * cam.s,
  };
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Flight = {
  path: (t: number) => Cam;
  duration: number;
  animations: Animation[];
};

export function Zoom({ values }: VersionProps) {
  const look = String(values.look);
  const speed = Number(values.speed ?? 1200);
  const consoleRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const floorRootRef = useRef<HTMLDivElement>(null);
  const componentRootRef = useRef<HTMLDivElement>(null);
  const [level, setLevel] = useState(0);
  // The levels the camera passes through on its way: [level, level] at rest
  const [span, setSpan] = useState<[number, number]>([0, 0]);
  const levelRef = useRef(0);
  const camRef = useRef<Cam>(IDENTITY);
  const flightRef = useRef<Flight | null>(null);
  const shownRef = useRef(-1);
  const measured = useMeasured(consoleRef, look);
  const { frames, hints, component } = geometry(measured);
  const moving = span[0] !== span[1];

  function go(next: number) {
    const target = Math.max(0, Math.min(LAST, next));

    if (target === levelRef.current) {
      return;
    }

    levelRef.current = target;
    setLevel(target);
    setSpan(([low, high]) => [Math.min(low, target), Math.max(high, target)]);
  }

  // Where the camera is right now, even mid-flight, so a new step can start from there
  function currentCam() {
    const flight = flightRef.current;

    if (!flight) {
      return camRef.current;
    }

    const elapsed = flight.animations[0]!.currentTime;
    const progress = typeof elapsed === "number" ? elapsed / flight.duration : 0;

    return flight.path(easeInOut(Math.min(1, progress)));
  }

  function place(cam: Cam) {
    floorRootRef.current!.style.transform = toCss(cam);
    componentRootRef.current!.style.transform = toCss(compose(cam, component));
    camRef.current = cam;
  }

  // Fly the camera when the level changes; snap it when only the measurements moved
  useLayoutEffect(() => {
    const target = frames[level]!;
    const first = shownRef.current === -1;
    const levelChanged = shownRef.current !== level;

    shownRef.current = level;

    if (first || !levelChanged) {
      if (!flightRef.current) {
        place(target);
      }

      return;
    }

    const from = currentCam();
    const settle = () => {
      flightRef.current = null;
      setSpan([levelRef.current, levelRef.current]);
    };

    flightRef.current?.animations.forEach((animation) => animation.cancel());
    flightRef.current = null;
    // The resting transform goes on first; the animation plays over it and leaves nothing behind
    place(target);

    if (reducedMotion()) {
      viewRef.current!.animate([{ opacity: 0.1 }, { opacity: 1 }], {
        duration: 320,
        easing: "ease-out",
      });
      settle();

      return;
    }

    // The easing is baked into the keyframes so a flight can be read back at any moment
    const path = zoomPath(from, target);
    const steps = 48;
    const cams = Array.from({ length: steps + 1 }, (_, index) => path(easeInOut(index / steps)));
    // Longer dives take a little longer: one "speed" for a 4× step
    const depth = Math.abs(Math.log(target.s / from.s)) / Math.log(4);
    const duration = speed * Math.max(0.7, Math.min(2.2, 0.55 + depth * 0.45));
    const animations = [
      floorRootRef.current!.animate(
        cams.map((cam) => ({ transform: toCss(cam) })),
        { duration },
      ),
      componentRootRef.current!.animate(
        cams.map((cam) => ({ transform: toCss(compose(cam, component)) })),
        { duration },
      ),
    ];
    const flight: Flight = { path, duration, animations };

    flightRef.current = flight;
    animations[0]!.finished.then(
      () => {
        if (flightRef.current === flight) {
          settle();
        }
      },
      () => {},
    );
  });

  // Keyboard: + and −, or ArrowUp and ArrowDown. The lab owns ArrowLeft/Right, digits, R and H.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key === "+" || event.key === "=" || event.key === "ArrowUp") {
        go(levelRef.current + 1);
      } else if (event.key === "-" || event.key === "_" || event.key === "ArrowDown") {
        go(levelRef.current - 1);
      } else {
        return;
      }

      event.preventDefault();
    }

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The wheel steps one level per gesture: the first tick moves, the rest wait for a quiet moment
  useEffect(() => {
    const view = viewRef.current!;
    let locked = false;
    let timer = 0;

    function onWheel(event: WheelEvent) {
      event.preventDefault();
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (locked = false), 280);

      if (locked || Math.abs(event.deltaY) < 3) {
        return;
      }

      locked = true;
      go(levelRef.current + (event.deltaY < 0 ? 1 : -1));
    }

    view.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      view.removeEventListener("wheel", onWheel);
      window.clearTimeout(timer);
    };
  }, []);

  const current = LEVELS[level]!;
  const hint = !moving && level < LAST ? onScreen(frames[level]!, hints[level]!) : null;

  return (
    <SketchPage look={look} wobble={0} version="zoom">
      <Fit width={VIEW.width} height={VIEW.height + GAP + STRIP_H}>
        <div className="zoom" style={{ "--zoom-speed": `${speed}ms` } as CSSProperties}>
          <div ref={viewRef} className="zoom__view" data-moving={moving || undefined}>
            {/* Root one: floor, desk, console. Hidden once the camera is past the console. */}
            <div
              ref={floorRootRef}
              className="zoom__root"
              data-off={span[0] > 3 || undefined}
              aria-hidden="true"
              inert
            >
              <div className="zoom__layer" data-off={span[0] > 0 || undefined}>
                <Floor />
              </div>
              <div
                className="zoom__nest zoom__fade"
                data-on={level >= 1 || undefined}
                style={{ transform: toCss(DESK_PLACE) }}
              >
                <Desk>
                  <Console ref={consoleRef} tab="compliance" />
                </Desk>
              </div>
            </div>

            {/* Root two: the component, and the code inside its checkbox */}
            <div
              ref={componentRootRef}
              className="zoom__root"
              data-off={span[1] < 4 || undefined}
              inert={level < 4}
            >
              <div className="zoom__fade" data-on={level >= 4 || undefined}>
                <Component active={level === 4}>
                  <div
                    className="zoom__nest zoom__fade"
                    data-on={level >= 5 || undefined}
                    style={{ transform: toCss(CODE_PLACE) }}
                  >
                    <Code />
                  </div>
                </Component>
              </div>
            </div>

            {hint && (
              <button
                key={level}
                type="button"
                className="zoom__hint"
                // On the component the checkbox itself is for trying out, so only the label zooms
                data-label-only={level === 4 || undefined}
                style={{
                  left: hint.x - 6,
                  top: hint.y - 6,
                  width: hint.w + 12,
                  height: hint.h + 12,
                }}
                onClick={() => go(level + 1)}
                aria-label={`Zoom into the ${LEVELS[level + 1]!.name.toLowerCase()}`}
              >
                <span className="zoom__hint-label">{current.hint}</span>
              </button>
            )}
          </div>

          <div className="zoom__strip" style={{ height: STRIP_H }}>
            <div className="zoom__caption" key={level} aria-live="polite">
              <p className="zoom__eyebrow">
                <span className="zoom__step">
                  {level + 1}/{LEVELS.length}
                </span>
                {current.name} · {current.tag}
              </p>
              <p className="zoom__line">{current.line}</p>
            </div>

            <div className="zoom__controls">
              <ol className="zoom__ruler" style={{ "--zoom-at": level } as CSSProperties}>
                {LEVELS.map((item, index) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      className="zoom__stop"
                      data-active={index === level || undefined}
                      onClick={() => go(index)}
                      aria-current={index === level ? "step" : undefined}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="zoom__buttons">
                <span className="zoom__keys">scroll, or + and −</span>
                <button
                  type="button"
                  className="zoom__button"
                  onClick={() => go(level - 1)}
                  disabled={level === 0}
                >
                  − Zoom out
                </button>
                <button
                  type="button"
                  className="zoom__button"
                  onClick={() => go(level + 1)}
                  disabled={level === LAST}
                >
                  Zoom in +
                </button>
              </div>
            </div>
          </div>
        </div>
      </Fit>
    </SketchPage>
  );
}
