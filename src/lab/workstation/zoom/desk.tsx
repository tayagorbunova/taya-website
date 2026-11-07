import type { ReactNode } from "react";
import { SCENE, type Rect } from "../shared/layout";

// The marked desk, seen from the chair, drawn at 1200 × 720. The console sits in SCREEN.
export const SCREEN: Rect = { x: 350, y: 96, w: 500, h: 312.5 };

export function Desk({ children }: { children: ReactNode }) {
  return (
    <div className="zoom-desk">
      <span className="zoom-scene__paper" aria-hidden="true" />
      <svg
        className="zoom-desk__drawing"
        viewBox="0 0 1200 720"
        width={1200}
        height={720}
        aria-hidden="true"
      >
        {/* Desk: top surface, front edge, legs */}
        <path className="zoom-desk__surface" d="M130 470H1070L1160 606H40Z" />
        <path
          className="zoom-desk__line"
          d="M40 606v30h1120v-30M76 636v84M1124 636v84M200 636v60M1000 636v60"
        />

        {/* Plant */}
        <path className="zoom-desk__fill" d="M178 412h84l-10 66h-64Z" />
        <path
          className="zoom-desk__line"
          d="M220 412c-6-40-40-58-62-60 6 30 34 52 62 60zm0 0c4-52 30-76 52-84 2 40-22 70-52 84zm0 0c-2-46-6-80 2-112 18 30 12 74-2 112z"
        />

        {/* Monitor: bezel, stand, base */}
        <rect className="zoom-desk__bezel" x={330} y={76} width={540} height={352.5} rx={14} />
        <path className="zoom-desk__fill" d="M582 428h36l8 54h-52Z" />
        <ellipse className="zoom-desk__fill" cx={600} cy={490} rx={96} ry={13} />
        <circle className="zoom-desk__dot" cx={600} cy={418} r={3.5} />

        {/* Sticky note on the bezel */}
        <g className="zoom-desk__sticky" transform="rotate(6 884 346)">
          <rect x={834} y={300} width={100} height={92} rx={2} />
          <text x={848} y={336}>
            ⌥N
          </text>
          <text x={848} y={370}>
            take next
          </text>
        </g>

        {/* Notebook and pen */}
        <path className="zoom-desk__fill" d="M196 520h150l14 66H176Z" />
        <path className="zoom-desk__faint" d="M212 538h120M208 552h126M204 566h132" />
        <path className="zoom-desk__line" d="M300 512l70 52" />

        {/* Keyboard */}
        <path className="zoom-desk__fill" d="M420 512h360l26 66H394Z" />
        <path className="zoom-desk__faint" d="M426 528h348M418 544h364M410 560h380" />
        <path className="zoom-desk__line" d="M520 566h160l2 8H518Z" />

        {/* Mouse */}
        <ellipse className="zoom-desk__fill" cx={876} cy={552} rx={22} ry={15} />
        <path className="zoom-desk__line" d="M876 537v10" />

        {/* Mug, with steam */}
        <path className="zoom-desk__fill" d="M950 430v80c0 12 80 12 80 0v-80" />
        <ellipse className="zoom-desk__fill" cx={990} cy={430} rx={40} ry={9} />
        <path className="zoom-desk__line" d="M1030 448c30 0 30 46 0 46" />
        <path
          className="zoom-desk__faint"
          d="M976 410c-10-14 10-22 0-38M1002 410c-10-14 10-22 0-38"
        />
      </svg>
      <div
        className="zoom-desk__screen"
        style={{ left: SCREEN.x, top: SCREEN.y, scale: String(SCREEN.w / SCENE.width) }}
      >
        {children}
      </div>
    </div>
  );
}
