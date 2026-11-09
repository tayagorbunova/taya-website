import type { CSSProperties } from "react";
import "./stamp.css";

export type Shape = "circle" | "square" | "triangle";

export const STAMPS: { id: string; label: string; shape: Shape; colour: string }[] = [
  { id: "about", label: "About", shape: "circle", colour: "#2e8a7c" },
  { id: "resume", label: "Resume", shape: "square", colour: "#56699c" },
  { id: "projects", label: "Projects", shape: "triangle", colour: "#f2735a" },
];

export function ShapeMark({
  shape,
  size,
  filled,
}: {
  shape: Shape;
  size: number;
  filled?: boolean;
}) {
  const half = size / 2;
  const fill = filled ? "currentColor" : "none";

  if (shape === "circle") {
    return <circle cx={half} cy={half} r={half - 2} fill={fill} />;
  }

  if (shape === "square") {
    return <rect x={2} y={2} width={size - 4} height={size - 4} fill={fill} />;
  }

  return <polygon points={`${half},2 ${size - 2},${size - 3} 2,${size - 3}`} fill={fill} />;
}

export function Stamp({
  label,
  shape,
  colour,
  number,
}: {
  label: string;
  shape: Shape;
  colour: string;
  number: number;
}) {
  return (
    <span className="stamp" style={{ "--stamp-colour": colour } as CSSProperties}>
      <span className="stamp__field">
        <span className="stamp__top">
          <span>{label}</span>
          <span>0{number}</span>
        </span>
        <svg className="stamp__mark" viewBox="0 0 44 44" aria-hidden="true">
          <ShapeMark shape={shape} size={44} />
        </svg>
        <span className="stamp__foot">T. Gorbunova</span>
      </span>
    </span>
  );
}
