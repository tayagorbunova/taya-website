import { useState, type PointerEvent } from "react";
import type { TabId } from "../workstation/shared/data";
import { findPart, type PartId } from "../workstation/shared/parts";
import { Fit } from "./fit";
import { GeneralNotes, Key, Revisions, TitleBlock } from "./notes";
import { FOUNDATION, Foundation, Plan, TAB_SLOTS } from "./plan";

export const SHEET = { width: 1640, height: 1100 };
// Where the plan sits on the sheet, and how much it's scaled down
const ORIGIN = { x: 130, y: 200 };
const SCALE = 0.9;

type Callout = { id: PartId; anchor: [number, number]; balloon: [number, number] };

const tabMid = (tab: TabId) => TAB_SLOTS[tab].x + TAB_SLOTS[tab].w / 2;

// In plan coordinates. Balloons sit outside the console, leaders run in to a dot on the part.
const CALLOUTS: Callout[] = [
  { id: "shell", anchor: [560, 24], balloon: [560, -48] },
  { id: "rail", anchor: [32, 184], balloon: [-52, 184] },
  { id: "chat", anchor: [205, 353], balloon: [-52, 353] },
  { id: "panel", anchor: [1096, 70], balloon: [1172, 70] },
  { id: "accounts", anchor: [tabMid("accounts"), 64], balloon: [tabMid("accounts"), -48] },
  { id: "compliance", anchor: [tabMid("compliance"), 64], balloon: [tabMid("compliance"), -48] },
  { id: "tasks", anchor: [tabMid("tasks"), 64], balloon: [tabMid("tasks"), -48] },
  { id: "timeline", anchor: [tabMid("history"), 64], balloon: [tabMid("history"), -48] },
  { id: "design-system", anchor: [990, 24], balloon: [990, -48] },
  { id: "platform", anchor: [1096, FOUNDATION.y + 9], balloon: [1172, FOUNDATION.y + 9] },
];

const BALLOON_R = 13;

function partFrom(event: PointerEvent) {
  const element = (event.target as Element).closest<SVGElement>("[data-part]");

  return (element?.dataset.part as PartId | undefined) ?? null;
}

// Plan-view dimension line with end ticks and the length written in the middle
function Dimension({
  from,
  to,
  at,
  vertical,
  label,
}: {
  from: number;
  to: number;
  at: number;
  vertical?: boolean;
  label: string;
}) {
  const mid = (from + to) / 2;

  return vertical ? (
    <g className="dr-dimension">
      <line x1={at} y1={from} x2={at} y2={to} />
      <line x1={at - 5} y1={from} x2={at + 5} y2={from} />
      <line x1={at - 5} y1={to} x2={at + 5} y2={to} />
      <text x={at - 8} y={mid} textAnchor="middle" transform={`rotate(-90 ${at - 8} ${mid})`}>
        {label}
      </text>
    </g>
  ) : (
    <g className="dr-dimension">
      <line x1={from} y1={at} x2={to} y2={at} />
      <line x1={from} y1={at - 5} x2={from} y2={at + 5} />
      <line x1={to} y1={at - 5} x2={to} y2={at + 5} />
      <text x={mid} y={at - 7} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

// The engineering-sheet frame, with grid references between the two borders
export function Frame() {
  const columns = 8;
  const rows = 5;
  const inner = { x: 34, y: 34, w: SHEET.width - 68, h: SHEET.height - 68 };

  return (
    <g className="dr-frame">
      <rect
        className="dr-faint"
        x={16}
        y={16}
        width={SHEET.width - 32}
        height={SHEET.height - 32}
      />
      <rect
        className="dr-line dr-border"
        x={inner.x}
        y={inner.y}
        width={inner.w}
        height={inner.h}
      />
      {Array.from({ length: columns }, (_, index) => {
        const x = inner.x + (inner.w / columns) * (index + 0.5);

        return (
          <g key={`c${index}`}>
            <text className="dr-text dr-small dr-ref" x={x} y={29} textAnchor="middle">
              {index + 1}
            </text>
            <text
              className="dr-text dr-small dr-ref"
              x={x}
              y={SHEET.height - 21}
              textAnchor="middle"
            >
              {index + 1}
            </text>
            {index > 0 && (
              <>
                <line
                  className="dr-faint"
                  x1={inner.x + (inner.w / columns) * index}
                  y1={16}
                  x2={inner.x + (inner.w / columns) * index}
                  y2={34}
                />
                <line
                  className="dr-faint"
                  x1={inner.x + (inner.w / columns) * index}
                  y1={SHEET.height - 34}
                  x2={inner.x + (inner.w / columns) * index}
                  y2={SHEET.height - 16}
                />
              </>
            )}
          </g>
        );
      })}
      {Array.from({ length: rows }, (_, index) => {
        const y = inner.y + (inner.h / rows) * (index + 0.5) + 4;
        const letter = String.fromCharCode(65 + index);

        return (
          <g key={`r${index}`}>
            <text className="dr-text dr-small dr-ref" x={25} y={y} textAnchor="middle">
              {letter}
            </text>
            <text
              className="dr-text dr-small dr-ref"
              x={SHEET.width - 25}
              y={y}
              textAnchor="middle"
            >
              {letter}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function Sheet({ labelled, grid }: { labelled: boolean; grid: boolean }) {
  const [pinned, setPinned] = useState<PartId | null>(null);
  const [hovered, setHovered] = useState<PartId | null>(null);
  const [chosenTab, setChosenTab] = useState<TabId>("accounts");
  const active = hovered ?? pinned;
  const tab = (active && findPart(active).tab) || chosenTab;

  function pick(part: PartId) {
    setPinned((current) => (current === part ? null : part));
    const next = findPart(part).tab;

    if (next) {
      setChosenTab(next);
    }
  }

  return (
    <Fit width={SHEET.width} height={SHEET.height}>
      <div className="dr-sheet" data-active={active ?? undefined} data-grid={grid || undefined}>
        <svg
          className="dr-svg"
          viewBox={`0 0 ${SHEET.width} ${SHEET.height}`}
          width={SHEET.width}
          height={SHEET.height}
        >
          <defs>
            <pattern
              id="dr-hatch"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line className="dr-hatch-line" x1="0" y1="0" x2="0" y2="7" />
            </pattern>
            <pattern id="dr-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path className="dr-grid-line" d="M18 0H0V18" />
            </pattern>
          </defs>

          <rect
            className="dr-grid"
            x={34}
            y={34}
            width={SHEET.width - 68}
            height={SHEET.height - 68}
          />
          <Frame />

          <g
            transform={`translate(${ORIGIN.x} ${ORIGIN.y}) scale(${SCALE})`}
            onPointerOver={(event) => setHovered(partFrom(event))}
            onPointerLeave={() => setHovered(null)}
            onClick={(event) => {
              const part = partFrom(event as unknown as PointerEvent);

              if (part) {
                pick(part);
              }
            }}
          >
            <rect className="dr-line dr-paper" x={0} y={0} width={1120} height={700} rx={8} />
            <Plan tab={tab} labelled={labelled} active={active} />
            <rect className="dr-line dr-outline" x={0} y={0} width={1120} height={700} rx={8} />
            <Foundation labelled={labelled} active={active === "platform"} />

            <Dimension from={0} to={64} at={790} label="64" />
            <Dimension from={64} to={520} at={790} label="456" />
            <Dimension from={520} to={1120} at={790} label="600" />
            <Dimension from={0} to={48} at={-86} vertical label="48" />
            <Dimension from={48} to={700} at={-86} vertical label="652" />

            {CALLOUTS.map(({ id, anchor, balloon }, index) => {
              const [ax, ay] = anchor;
              const [bx, by] = balloon;
              const length = Math.hypot(ax - bx, ay - by);
              const ex = bx + ((ax - bx) / length) * BALLOON_R;
              const ey = by + ((ay - by) / length) * BALLOON_R;

              return (
                <g
                  key={id}
                  className="dr-callout"
                  data-part={id}
                  data-active={active === id || undefined}
                >
                  <line className="dr-leader" x1={ex} y1={ey} x2={ax} y2={ay} />
                  <circle className="dr-anchor" cx={ax} cy={ay} r={2.6} />
                  <circle className="dr-balloon" cx={bx} cy={by} r={BALLOON_R} />
                  <text className="dr-balloon-text" x={bx} y={by + 4} textAnchor="middle">
                    {index + 1}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        <header className="dr-header" style={{ left: 70, top: 64 }}>
          <h1>Workstation</h1>
          <p>Internal operations console · plan view</p>
        </header>

        <div className="dr-column" style={{ left: 1236, top: 64, width: 340 }}>
          <Revisions />
          <Key
            items={CALLOUTS.map(({ id }, index) => ({ id, number: index + 1 }))}
            active={active}
            onHover={setHovered}
            onPick={pick}
          />
        </div>

        <div style={{ position: "absolute", left: 70, top: 952, width: 1100 }}>
          <GeneralNotes />
        </div>

        <div style={{ position: "absolute", left: 1236, bottom: 56, width: 340 }}>
          <TitleBlock view="Plan" />
        </div>
      </div>
    </Fit>
  );
}
