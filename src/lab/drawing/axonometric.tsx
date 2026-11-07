import { useState, type ReactNode } from "react";
import { type PartId } from "../workstation/shared/parts";
import { Fit } from "./fit";
import { GeneralNotes, Key, Revisions, TitleBlock } from "./notes";
import { Badge, Button, Checkbox, Plan, Toggle } from "./plan";
import { Frame, SHEET } from "./sheet";

// The plan is rotated 30° and squashed to half height: a planometric view built from plain SVG transforms
const ANGLE = 30;
const SQUASH = 0.5;
const LIFT = 40;
const COS = Math.cos((ANGLE * Math.PI) / 180);
const SIN = Math.sin((ANGLE * Math.PI) / 180);
// Projected bounds of the 1120 × 700 plane
const LEFT = -700 * SIN;
const RIGHT = 1120 * COS;
const BOTTOM = (1120 * SIN + 700 * COS) * SQUASH;
// The plane's right-hand corner, where each layer's leader starts
const CORNER = { x: 1120 * COS, y: 1120 * SIN * SQUASH };

const AREA = { x: 80, y: 150, w: 1060, h: 780 };

type Layer = { id: PartId; title: string; draw: (labelled: boolean) => ReactNode };

function DesignSystemSheet({ labelled }: { labelled: boolean }) {
  return (
    <g>
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <Button
            x={80}
            y={90 + row * 70}
            w={140}
            text={["Primary", "Secondary", "Take next"][row]!}
            labelled={labelled}
            primary={row === 0}
          />
          <Checkbox x={280} y={98 + row * 70} checked={row !== 1} />
          <Toggle x={340} y={97 + row * 70} on={row !== 2} />
          <Badge
            x={420}
            y={95 + row * 70}
            w={80}
            text={["on hold", "Complete", "UK"][row]!}
            labelled={labelled}
          />
        </g>
      ))}
      {[0, 1].map((row) => (
        <rect
          key={row}
          className="dr-line dr-ds"
          x={80}
          y={330 + row * 60}
          width={420}
          height={34}
          rx={5}
        />
      ))}
      <rect className="dr-line dr-ds" x={600} y={90} width={420} height={44} rx={5} />
      {[0, 1, 2, 3].map((row) => (
        <line
          key={row}
          className="dr-faint"
          x1={600}
          y1={180 + row * 40}
          x2={1020}
          y2={180 + row * 40}
        />
      ))}
      <rect className="dr-line dr-ds" x={600} y={360} width={200} height={130} rx={6} />
      <rect className="dr-line dr-ds" x={820} y={360} width={200} height={130} rx={6} />
      {labelled && (
        <text className="dr-text dr-heading" x={80} y={60}>
          @ws/ui
        </text>
      )}
    </g>
  );
}

function PlatformPlate({ labelled }: { labelled: boolean }) {
  const modules = [
    "api clients",
    "auth",
    "permissions",
    "forms",
    "analytics",
    "errors",
    "hotkeys",
    "websockets",
  ];

  return (
    <g>
      {modules.map((name, index) => {
        const x = 80 + (index % 4) * 250;
        const y = 180 + Math.floor(index / 4) * 200;

        return (
          <g key={name}>
            <rect className="dr-line" x={x} y={y} width={210} height={150} rx={6} />
            <rect className="dr-hatch-fill" x={x} y={y} width={210} height={150} rx={6} />
            {labelled && (
              <text className="dr-text" x={x + 16} y={y + 28}>
                {name}
              </text>
            )}
          </g>
        );
      })}
      {labelled && (
        <text className="dr-text dr-heading" x={80} y={120}>
          @ws/utils
        </text>
      )}
    </g>
  );
}

// Top to bottom
const LAYERS: Layer[] = [
  {
    id: "shell",
    title: "Shell and navigation",
    draw: (labelled) => (
      <Plan tab="accounts" labelled={labelled} active={null} only={["rail", "topbar"]} />
    ),
  },
  {
    id: "chat",
    title: "Real-time chat",
    draw: (labelled) => <Plan tab="accounts" labelled={labelled} active={null} only={["chat"]} />,
  },
  {
    id: "panel",
    title: "Widgets",
    draw: (labelled) => (
      <Plan tab="compliance" labelled={labelled} active={null} only={["tabs", "widget"]} />
    ),
  },
  {
    id: "design-system",
    title: "Design system",
    draw: (labelled) => <DesignSystemSheet labelled={labelled} />,
  },
  {
    id: "platform",
    title: "Platform library",
    draw: (labelled) => <PlatformPlate labelled={labelled} />,
  },
];

const PROJECT = `scale(1 ${SQUASH}) rotate(${ANGLE})`;
const PLANE = "M0 0H1120V700H0Z";

export function Axonometric({ labelled, spread }: { labelled: boolean; spread: number }) {
  const [pinned, setPinned] = useState<PartId | null>(null);
  const [hovered, setHovered] = useState<PartId | null>(null);
  const active = hovered ?? pinned;
  const stack = (LAYERS.length - 1) * spread + LIFT;
  const scale = Math.min(AREA.w / (RIGHT - LEFT + 200), AREA.h / (BOTTOM + stack));
  const ox = AREA.x - LEFT * scale;
  const oy = AREA.y + stack * scale;
  const depth = (index: number) => (LAYERS.length - 1 - index) * spread;

  // Labels follow the layers' corners down the right-hand side, kept apart so they never touch
  const labels: number[] = [];
  LAYERS.forEach((_, index) => {
    const y = oy + (CORNER.y - depth(index)) * scale;
    labels.push(index ? Math.max(y, labels[index - 1]! + 46) : y);
  });
  const labelX = ox + (RIGHT + 70) * scale;

  function pick(part: PartId) {
    setPinned((current) => (current === part ? null : part));
  }

  return (
    <Fit width={SHEET.width} height={SHEET.height}>
      <div className="dr-sheet dr-axo" data-active={active ?? undefined}>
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
          </defs>
          <Frame />

          <g transform={`translate(${ox} ${oy}) scale(${scale})`}>
            {/* Plumb lines from the top layer's corners down to the bottom one */}
            {[
              [0, 0],
              [1120, 0],
              [0, 700],
            ].map(([x, y]) => {
              const px = x! * COS - y! * SIN;
              const py = (x! * SIN + y! * COS) * SQUASH;

              return (
                <line
                  key={`${x}-${y}`}
                  className="dr-faint dr-dashed"
                  x1={px}
                  y1={py - depth(0)}
                  x2={px}
                  y2={py}
                />
              );
            })}

            {[...LAYERS].reverse().map((layer) => {
              const index = LAYERS.indexOf(layer);
              const isActive = active === layer.id;

              return (
                <g
                  key={layer.id}
                  className="dr-layer"
                  data-active={isActive || undefined}
                  data-muted={(active !== null && !isActive) || undefined}
                  style={{ transform: `translateY(${-depth(index) - (isActive ? LIFT : 0)}px)` }}
                >
                  <g transform={PROJECT}>
                    <path className="dr-plane" d={PLANE} />
                    {layer.draw(labelled)}
                    <path className="dr-line dr-plane-edge" d={PLANE} />
                  </g>
                </g>
              );
            })}

            {/* Hit areas stay where the layers rest, so a lifted layer never slips out from under the pointer */}
            {[...LAYERS].reverse().map((layer) => {
              const index = LAYERS.indexOf(layer);

              return (
                <path
                  key={layer.id}
                  className="dr-hit"
                  d={PLANE}
                  transform={`translate(0 ${-depth(index)}) ${PROJECT}`}
                  onPointerEnter={() => setHovered(layer.id)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => pick(layer.id)}
                />
              );
            })}
          </g>

          {LAYERS.map((layer, index) => {
            const x = ox + CORNER.x * scale;
            const y = oy + (CORNER.y - depth(index) - (active === layer.id ? LIFT : 0)) * scale;

            return (
              <g
                key={layer.id}
                className="dr-callout"
                data-active={active === layer.id || undefined}
              >
                <path
                  className="dr-leader"
                  d={`M${x} ${y}L${labelX - 50} ${labels[index]}H${labelX - 15}`}
                />
                <circle className="dr-anchor" cx={x} cy={y} r={2.6} />
                <circle className="dr-balloon" cx={labelX} cy={labels[index]} r={13} />
                <text
                  className="dr-balloon-text"
                  x={labelX}
                  y={labels[index]! + 4}
                  textAnchor="middle"
                >
                  {index + 1}
                </text>
                <text className="dr-text dr-axo-label" x={labelX + 24} y={labels[index]! + 4}>
                  {layer.title}
                </text>
              </g>
            );
          })}
        </svg>

        <header className="dr-header" style={{ left: 70, top: 64 }}>
          <h1>Workstation</h1>
          <p>Internal operations console · exploded axonometric</p>
        </header>

        <div className="dr-column" style={{ left: 1236, top: 64, width: 340 }}>
          <Revisions />
          <Key
            items={LAYERS.map(({ id, title }, index) => ({ id, number: index + 1, title }))}
            active={active}
            onHover={setHovered}
            onPick={pick}
          />
        </div>

        <div style={{ position: "absolute", left: 70, top: 952, width: 1100 }}>
          <GeneralNotes />
        </div>

        <div style={{ position: "absolute", left: 1236, bottom: 56, width: 340 }}>
          <TitleBlock view="Exploded axonometric" />
        </div>
      </div>
    </Fit>
  );
}
