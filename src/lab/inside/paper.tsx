import type { PointerEvent } from "react";
import { Badge, Button, Checkbox, Plan, Toggle } from "../drawing/plan";
import type { TabId } from "../workstation/shared/data";
import { findPart } from "../workstation/shared/parts";
import type { NoteId } from "./notes";

// The Workstation sheet from the folder: the console sketch plus three small side sketches
export const PAPER = { width: 1000, height: 707 };

const CONSOLE = { x: 44, y: 104, scale: 0.62 };
const SIDE_X = 784;

function noteFrom(event: PointerEvent) {
  const element = (event.target as Element).closest<SVGElement>("[data-part]");

  return (element?.dataset.part as NoteId | undefined) ?? null;
}

function Layers() {
  const plane = (y: number) => `M${SIDE_X + 10} ${y}l44 -19l44 19l-44 19z`;
  const names = ["host app", "widgets", "design system", "platform"];

  return (
    <g>
      {names.map((name, index) => {
        const y = 146 + index * 24;

        return (
          <g key={name}>
            <path className="dr-line dr-paper" d={plane(y)} />
            <line
              className="dr-faint dr-divider"
              x1={SIDE_X + 100}
              y1={y}
              x2={SIDE_X + 108}
              y2={y}
            />
            <text className="dr-text dr-small" x={SIDE_X + 112} y={y + 3}>
              {name}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Components() {
  const y = 298;

  return (
    <g>
      <Button x={SIDE_X + 10} y={y} w={70} text="Button" labelled={false} primary />
      <Button x={SIDE_X + 88} y={y} w={70} text="Button" labelled={false} />
      <Checkbox x={SIDE_X + 10} y={y + 46} checked />
      <Checkbox x={SIDE_X + 32} y={y + 46} />
      <Toggle x={SIDE_X + 58} y={y + 45} on />
      <Badge x={SIDE_X + 100} y={y + 43} w={58} text="" labelled={false} />
      <rect className="dr-line dr-ds" x={SIDE_X + 10} y={y + 78} width={148} height={26} rx={5} />
    </g>
  );
}

function Monorepo() {
  const y = 456;

  return (
    <g>
      {Array.from({ length: 35 }, (_, index) => {
        const column = index % 5;
        const row = Math.floor(index / 5);
        // A little scatter, like loose repos
        const dx = ((index * 7) % 5) - 2;
        const dy = ((index * 3) % 5) - 2;

        return (
          <rect
            key={index}
            className="dr-faint"
            x={SIDE_X + 10 + column * 11 + dx * 0.6}
            y={y + row * 11 + dy * 0.6}
            width={7}
            height={7}
            rx={1}
          />
        );
      })}
      <path className="dr-faint" d={`M${SIDE_X + 76} ${y + 38}h20m-5 -4l5 4l-5 4`} />
      <rect className="dr-line" x={SIDE_X + 106} y={y} width={52} height={76} rx={4} />
      {Array.from({ length: 42 }, (_, index) => (
        <rect
          key={index}
          className={index < 25 ? "dr-solid-fill dr-cell" : "dr-faint"}
          x={SIDE_X + 111 + (index % 6) * 7.5}
          y={y + 6 + Math.floor(index / 6) * 9.5}
          width={5}
          height={6}
          rx={1}
        />
      ))}
    </g>
  );
}

function Caption({ y, text }: { y: number; text: string }) {
  return (
    <text className="dr-text dr-small dr-muted" x={SIDE_X + 10} y={y}>
      {text}
    </text>
  );
}

type PaperProps = {
  tab: TabId;
  labelled: boolean;
  active: NoteId | null;
  onHover?: (note: NoteId | null) => void;
  onPick?: (note: NoteId) => void;
};

export function Paper({ tab, labelled, active, onHover, onPick }: PaperProps) {
  const planActive = active && active !== "layers" && active !== "monorepo" ? active : null;

  return (
    <svg
      className="in-paper"
      viewBox={`0 0 ${PAPER.width} ${PAPER.height}`}
      width={PAPER.width}
      height={PAPER.height}
      data-active={active ?? undefined}
      onPointerOver={onHover ? (event) => onHover(noteFrom(event)) : undefined}
      onPointerLeave={onHover ? () => onHover(null) : undefined}
      onClick={
        onPick
          ? (event) => {
              const note = noteFrom(event as unknown as PointerEvent);

              if (note) {
                onPick(note);
              }
            }
          : undefined
      }
    >
      <defs>
        {/* Graphite: the strokes show through a fine grain, like pencil on paper */}
        <filter id="in-graphite" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="4" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.75"
            result="grain"
          />
          <feComposite in="SourceGraphic" in2="grain" operator="in" />
        </filter>
      </defs>

      <text className="in-paper__title" x={44} y={60}>
        Workstation
      </text>
      <text className="in-paper__meta" x={44} y={80}>
        Internal operations console · ANNA Money · 2022 to 2026
      </text>

      <g className="in-drawing">
        <g
          transform={`translate(${CONSOLE.x} ${CONSOLE.y}) scale(${CONSOLE.scale})`}
          className="in-console"
        >
          <rect
            className="dr-line in-console__frame"
            x={0}
            y={0}
            width={1120}
            height={700}
            rx={10}
          />
          <Plan tab={tab} labelled={labelled} active={planActive} />
        </g>

        <g className="in-side" data-part="layers" data-lit={active === "layers" || undefined}>
          <rect className="dr-region" x={SIDE_X} y={104} width={180} height={150} />
          <Caption y={240} text="Layers" />
          <Layers />
        </g>
        <g
          className="in-side"
          data-part="design-system"
          data-lit={active === "design-system" || undefined}
        >
          <rect className="dr-region" x={SIDE_X} y={282} width={180} height={150} />
          <Caption y={420} text={findPart("design-system").title} />
          <Components />
        </g>
        <g className="in-side" data-part="monorepo" data-lit={active === "monorepo" || undefined}>
          <rect className="dr-region" x={SIDE_X} y={446} width={180} height={124} />
          <Caption y={556} text="35 repos, one monorepo" />
          <Monorepo />
        </g>
      </g>

      <text className="in-paper__meta" x={44} y={PAPER.height - 40}>
        A sketch. The real console is internal, so every name and number on it is made up.
      </text>
    </svg>
  );
}
