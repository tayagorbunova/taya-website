import type { Rect } from "../shared/layout";

// A top-down office floor, 1200 × 720. Lines don't thicken as the camera dives in (non-scaling strokes).

const SLOT = { w: 40, h: 24 };
const BENCH_H = SLOT.h * 2;

type Area = { label: string; x: number; y: number; cols: number; benches: number[] };

const AREAS: Area[] = [
  { label: "Support", x: 70, y: 96, cols: 10, benches: [0, 76, 152] },
  { label: "Compliance", x: 600, y: 96, cols: 8, benches: [0, 76, 152] },
  { label: "Payments", x: 70, y: 436, cols: 10, benches: [0, 76] },
];

// The marked desk: Compliance, middle bench, the row facing down, fourth along.
// The slot holds the desk and its chair, and has the viewport's 5:3 shape so the desk scene fits it exactly.
export const MY_DESK: Rect = { x: 600 + 3 * SLOT.w, y: 96 + 76 + SLOT.h, w: SLOT.w, h: SLOT.h };

type Desk = { x: number; y: number; facing: "up" | "down"; mine: boolean };

const DESKS: Desk[] = AREAS.flatMap((area) =>
  area.benches.flatMap((offset) =>
    Array.from({ length: area.cols }, (_, col) => {
      const x = area.x + col * SLOT.w;
      const y = area.y + offset;

      return [
        { x, y, facing: "up" as const, mine: false },
        {
          x,
          y: y + SLOT.h,
          facing: "down" as const,
          mine: x === MY_DESK.x && y + SLOT.h === MY_DESK.y,
        },
      ];
    }).flat(),
  ),
);

export const DESK_COUNT = DESKS.length;

// One desk in its slot. "Down" desks have the desk on top and the chair below, like the desk scene.
function FloorDesk({ x, y, facing, mine }: Desk) {
  const deskY = facing === "down" ? y : y + 8;
  const chairY = facing === "down" ? y + 20 : y + 4;
  const screenY = facing === "down" ? y + 2 : y + 20.5;

  return (
    <g className="zoom-floor__desk" data-mine={mine || undefined}>
      <circle className="zoom-floor__chair" cx={x + 20} cy={chairY} r={4.6} />
      <rect className="zoom-floor__top" x={x + 1} y={deskY} width={38} height={16} rx={1.5} />
      <rect
        className="zoom-floor__screen"
        x={x + 12}
        y={screenY}
        width={16}
        height={2.6}
        rx={0.6}
      />
    </g>
  );
}

function Table({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      {[0, 90, 180, 270].map((angle) => (
        <circle
          key={angle}
          className="zoom-floor__chair"
          cx={cx + Math.cos((angle * Math.PI) / 180) * 27}
          cy={cy + Math.sin((angle * Math.PI) / 180) * 27}
          r={5}
        />
      ))}
      <circle className="zoom-floor__top" cx={cx} cy={cy} r={18} />
    </g>
  );
}

function Plant({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g className="zoom-floor__plant">
      <circle cx={cx} cy={cy} r={9} />
      <path
        d={`M${cx - 9} ${cy}h18M${cx} ${cy - 9}v18M${cx - 6} ${cy - 6}l12 12M${cx + 6} ${cy - 6}l-12 12`}
      />
    </g>
  );
}

export function Floor() {
  return (
    <svg className="zoom-floor" viewBox="0 0 1200 720" width={1200} height={720} aria-hidden="true">
      {/* Walls, with a gap for the entrance */}
      <path className="zoom-floor__wall" d="M560 696H24V24h1152v672H640" />
      <path className="zoom-floor__line" d="M560 696a80 80 0 0 1 80 0" strokeDasharray="3 4" />

      {AREAS.map((area) => {
        const width = area.cols * SLOT.w;
        const height = area.benches[area.benches.length - 1]! + BENCH_H;

        return (
          <g key={area.label}>
            <rect
              className="zoom-floor__zone"
              x={area.x - 22}
              y={area.y - 46}
              width={width + 44}
              height={height + 66}
              rx={10}
            />
            <text className="zoom-floor__label" x={area.x - 8} y={area.y - 18}>
              {area.label}
            </text>
          </g>
        );
      })}

      {DESKS.map((desk) => (
        <FloorDesk key={`${desk.x}-${desk.y}`} {...desk} />
      ))}

      {/* Rooms on the right */}
      <path className="zoom-floor__wall" d="M960 24v150M960 204v116h216M960 204h216" />
      <path className="zoom-floor__line" d="M960 174a30 30 0 0 1 30 30" strokeDasharray="3 4" />
      <rect className="zoom-floor__top" x={1010} y={70} width={120} height={60} rx={6} />
      {[1020, 1050, 1080, 1110].map((x) => (
        <g key={x}>
          <circle className="zoom-floor__chair" cx={x + 5} cy={60} r={5} />
          <circle className="zoom-floor__chair" cx={x + 5} cy={140} r={5} />
        </g>
      ))}
      <text className="zoom-floor__label zoom-floor__label--small" x={980} y={186}>
        Meeting room
      </text>
      <rect className="zoom-floor__top" x={1060} y={236} width={70} height={40} rx={20} />
      <text className="zoom-floor__label zoom-floor__label--small" x={980} y={306}>
        Quiet room
      </text>

      {/* Kitchen */}
      <path className="zoom-floor__wall" d="M580 380h340v120" />
      <rect className="zoom-floor__top" x={600} y={396} width={300} height={22} rx={3} />
      <Table cx={650} cy={500} />
      <Table cx={760} cy={540} />
      <Table cx={860} cy={480} />
      <Table cx={680} cy={610} />
      <text className="zoom-floor__label zoom-floor__label--small" x={604} y={450}>
        Kitchen
      </text>

      {/* Lifts and stairs */}
      <path className="zoom-floor__wall" d="M980 500h196M980 500v196" />
      {[1000, 1060].map((x) => (
        <g key={x}>
          <rect className="zoom-floor__top" x={x} y={520} width={46} height={46} rx={2} />
          <path className="zoom-floor__line" d={`M${x} 520l46 46M${x + 46} 520l-46 46`} />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, step) => (
        <path key={step} className="zoom-floor__line" d={`M${1000 + step * 18} 600v70`} />
      ))}
      <text className="zoom-floor__label zoom-floor__label--small" x={1000} y={596}>
        Lifts
      </text>

      <Plant cx={520} cy={60} />
      <Plant cx={548} cy={392} />
      <Plant cx={560} cy={652} />
      <Plant cx={940} cy={360} />
      <Plant cx={1150} cy={360} />
      <Plant cx={52} cy={664} />
    </svg>
  );
}
