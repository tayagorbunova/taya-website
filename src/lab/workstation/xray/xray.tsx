import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import type { VersionProps } from "../../version-props";
import { Console } from "../shared/console";
import type { TabId } from "../shared/data";
import { REGIONS, SCENE, type Rect, type RegionId } from "../shared/layout";
import { OVERVIEW, PARTS, VISIBLE_PARTS, findPart, type Part, type PartId } from "../shared/parts";
import { Fit, SketchPage } from "../shared/sketch";
import { STAGE, STRIP, XrayUnder, type Outline } from "./under";
import "./xray.css";

const CAPTION_GAP = 18;
const CAPTION_H = 92;
// Over the cards and their freeze toggles, so the lens shows something good before anyone moves it
const START = { x: 850, y: 214 };

type Point = { x: number; y: number };

// What gets an outline in the x-ray, and what it's called there
const PROBES: { selector: string; label: string; ds?: boolean }[] = [
  { selector: ".wsk-topbar__tab", label: "<CustomerTab>" },
  // Rail icons are outlined but not named; the rail's own label covers them
  { selector: ".wsk-rail__item", label: "" },
  { selector: ".wsk-chat__head", label: "<ChatHeader>" },
  { selector: ".wsk-chat__messages", label: "<MessageList>" },
  { selector: ".wsk-composer", label: "<Composer>" },
  { selector: ".wsk-tabs__tab", label: "<Tab>" },
  // The widget's own pieces, drawn dashed
  { selector: ".wsk-widget-slot .wsk-balance", label: "<Balance>" },
  { selector: ".wsk-widget-slot .wsk-card", label: "<PaymentCard>" },
  { selector: ".wsk-widget-slot .wsk-table__row", label: "" },
  { selector: ".wsk-widget-slot .wsk-list__row", label: "" },
  { selector: ".wsk-widget-slot .wsk-timeline__item", label: "" },
  // The design system, drawn in the accent colour
  { selector: ".wsk-button", label: "<Button>", ds: true },
  { selector: ".wsk-badge", label: "<Badge>", ds: true },
  { selector: ".wsk-checkbox", label: "<Checkbox>", ds: true },
  { selector: ".wsk-toggle", label: "<Toggle>", ds: true },
  { selector: ".wsk-widget-slot .wsk-table", label: "<Table>", ds: true },
  { selector: ".wsk-widget-slot .wsk-field", label: "<Field>", ds: true },
  { selector: ".wsk-widget-slot .wsk-progress", label: "<ProgressBar>", ds: true },
];

// Small enough that the lens over one should name the design system rather than the widget around it
const ATOMS = new Set(["<Button>", "<Badge>", "<Checkbox>", "<Toggle>"]);

const ZONES: RegionId[] = ["rail", "topbar", "chat", "tabs", "widget"];

function inside(rect: Rect, point: Point) {
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.w &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.h
  );
}

function measure(root: HTMLElement): Outline[] {
  const box = root.getBoundingClientRect();
  const scale = box.width / SCENE.width || 1;
  const outlines: Outline[] = [];

  for (const probe of PROBES) {
    root.querySelectorAll<HTMLElement>(probe.selector).forEach((element, index) => {
      const rect = element.getBoundingClientRect();
      const outline = {
        x: (rect.left - box.left) / scale,
        y: (rect.top - box.top) / scale,
        w: rect.width / scale,
        h: rect.height / scale,
      };
      const zone =
        ZONES.find((id) => inside(REGIONS[id], { x: outline.x + 1, y: outline.y + 1 })) ?? "widget";

      outlines.push({
        ...outline,
        id: `${probe.selector}-${index}`,
        label: probe.label,
        ds: Boolean(probe.ds),
        zone,
      });
    });
  }

  return outlines;
}

// Where each piece of the console sits, measured after fonts load and after the widget's entrance animation
function useOutlines(consoleRef: RefObject<HTMLElement | null>, look: string, tab: TabId) {
  const [outlines, setOutlines] = useState<Outline[]>([]);

  useLayoutEffect(() => {
    const root = consoleRef.current;
    let cancelled = false;

    if (!root) {
      return;
    }

    const run = () => {
      if (!cancelled) {
        setOutlines(measure(root));
      }
    };
    const late = window.setTimeout(run, 420);

    run();
    void document.fonts.ready.then(run);
    window.addEventListener("resize", run);

    return () => {
      cancelled = true;
      window.clearTimeout(late);
      window.removeEventListener("resize", run);
    };
  }, [consoleRef, look, tab]);

  return outlines;
}

function tabPart(tab: TabId): PartId {
  return PARTS.find((part) => part.tab === tab)?.id ?? "panel";
}

// The part under a point: a design-system piece wins over the region it sits in
function partAt(point: Point, tab: TabId, outlines: Outline[]): PartId | null {
  if (inside(STRIP, point)) {
    return "platform";
  }
  if (outlines.some((outline) => ATOMS.has(outline.label) && inside(outline, point))) {
    return "design-system";
  }
  if (inside(REGIONS.rail, point)) {
    return "rail";
  }
  if (inside(REGIONS.topbar, point)) {
    return "shell";
  }
  if (inside(REGIONS.chat, point)) {
    return "chat";
  }
  if (inside(REGIONS.tabs, point)) {
    return "panel";
  }
  if (inside(REGIONS.widget, point)) {
    return tabPart(tab);
  }

  return null;
}

// A title block, the way engineering drawings label what's on the sheet
function Caption({ part, point, mode }: { part: Part | null; point: Point; mode: string }) {
  const number = part ? VISIBLE_PARTS.indexOf(part) + 1 : 0;

  return (
    <div className="xray__caption" style={{ height: CAPTION_H, marginBlockStart: CAPTION_GAP }}>
      <p className="xray__hint wsk-hand">
        {mode === "lens"
          ? "Move the lens over the console to see what it's made of"
          : "Drag the divider to x-ray more of it"}
      </p>
      <dl className="xray__block" key={part?.id ?? "none"}>
        <div className="xray__cell xray__cell--title">
          <dt>Part {number > 0 ? `no. ${number}` : ""}</dt>
          <dd className="xray__title wsk-hand">{part?.title ?? OVERVIEW.title}</dd>
        </div>
        <div className="xray__cell xray__cell--summary">
          <dt>What it is</dt>
          <dd>{part?.summary ?? OVERVIEW.note}</dd>
        </div>
        <div className="xray__cell">
          <dt>Package</dt>
          <dd className="xray__mono">{part?.pkg ?? "@ws/*"}</dd>
        </div>
        <div className="xray__cell xray__cell--tags">
          <dt>Tags</dt>
          <dd>
            {(part?.tags ?? ["Sketch"]).map((tag) => (
              <span key={tag} className="wsk-tag">
                {tag}
              </span>
            ))}
          </dd>
        </div>
        <div className="xray__cell xray__cell--at">
          <dt>At</dt>
          <dd className="xray__mono">
            {Math.round(point.x)}, {Math.round(point.y)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function Xray({ values }: VersionProps) {
  const look = String(values.look);
  const mode = String(values.mode);
  const radius = Number(values.lens) / 2;
  const stageRef = useRef<HTMLDivElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [tab, setTab] = useState<TabId>("accounts");
  const [lens, setLens] = useState<Point>(START);
  const [split, setSplit] = useState(REGIONS.panel.x);
  const [pointer, setPointer] = useState<Point | null>(null);
  const outlines = useOutlines(consoleRef, look, tab);
  const isLens = mode === "lens";
  const probe = isLens ? lens : (pointer ?? { x: split, y: START.y });
  const partId = partAt(probe, tab, outlines);
  const part = partId ? findPart(partId) : null;

  function toScene(event: PointerEvent): Point {
    const box = stageRef.current!.getBoundingClientRect();
    const scale = box.width / STAGE.width || 1;
    const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value));

    return {
      x: clamp((event.clientX - box.left) / scale, STAGE.width),
      y: clamp((event.clientY - box.top) / scale, STAGE.height),
    };
  }

  // A mouse moves the lens just by hovering; touch and pen move it by dragging
  function onMove(event: PointerEvent) {
    const point = toScene(event);
    const follows = event.pointerType === "mouse" || dragging.current;

    if (isLens) {
      if (follows) {
        setLens(point);
      }
    } else {
      setPointer(point);
      if (dragging.current) {
        setSplit(point.x);
      }
    }
  }

  function onDown(event: PointerEvent) {
    if (isLens && event.pointerType !== "mouse") {
      dragging.current = true;
      setLens(toScene(event));
    }
  }

  function onUp() {
    dragging.current = false;
  }

  function grab(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging.current = true;
  }

  const clipPath = isLens
    ? `circle(${radius}px at ${lens.x}px ${lens.y}px)`
    : `inset(0 0 0 ${split}px)`;

  return (
    <SketchPage look={look} wobble={Number(values.wobble)} version="xray">
      <Fit width={STAGE.width} height={STAGE.height + CAPTION_GAP + CAPTION_H}>
        <div className="xray" data-mode={mode}>
          <div
            ref={stageRef}
            className="xray__stage"
            style={{ width: STAGE.width, height: STAGE.height }}
            onPointerMove={onMove}
            onPointerDown={onDown}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerLeave={() => setPointer(null)}
          >
            <Console ref={consoleRef} tab={tab} onTab={setTab} />
            <p
              className="xray__ghost wsk-hand"
              style={{ top: STRIP.y, width: STRIP.w, height: STRIP.h }}
            >
              {isLens ? "and under all of it… (bring the lens down here)" : "and under all of it…"}
            </p>

            <div
              className="xray__layer"
              style={{ clipPath, width: STAGE.width, height: STAGE.height }}
              aria-hidden="true"
            >
              <XrayUnder tab={tab} outlines={outlines} />
            </div>

            {isLens ? (
              <div
                className="xray__lens"
                style={{ left: lens.x, top: lens.y, width: radius * 2, height: radius * 2 }}
                aria-hidden="true"
              >
                <span className="xray__cross" />
                <span className="xray__handle" />
                <span className="xray__readout">
                  x {Math.round(lens.x)} · y {Math.round(lens.y)}
                </span>
              </div>
            ) : (
              <div
                className="xray__divider"
                style={{ left: split, height: STAGE.height }}
                onPointerDown={grab}
                role="separator"
                aria-orientation="vertical"
                aria-label="X-ray divider"
                aria-valuenow={Math.round(split)}
              >
                <span className="xray__grip">‹ ›</span>
                <span className="xray__readout">x {Math.round(split)}</span>
              </div>
            )}
          </div>

          <Caption part={part} point={probe} mode={mode} />
        </div>
      </Fit>
    </SketchPage>
  );
}
