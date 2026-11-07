import type { CSSProperties, PropsWithChildren } from "react";
import { stampOutlinePath } from "./stamp-outline";
import "./stamps.css";

type StampProps = PropsWithChildren<{
  width: number;
  height: number;
  notch?: number;
  paper?: string | undefined;
  edge?: string;
  edgeWidth?: number;
  edgeDash?: string;
  inset?: number;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}>;

export function Stamp({
  width,
  height,
  notch = Math.max(2.5, Math.min(width, height) / 24),
  paper = "#fff",
  edge = "none",
  edgeWidth = 1,
  edgeDash,
  inset,
  className,
  style,
  children,
}: StampProps) {
  const outline = stampOutlinePath({ width, height, notch });

  return (
    <div className={`stamp ${className ?? ""}`} style={{ width, height, ...style }}>
      <svg
        className="stamp__paper"
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        aria-hidden="true"
      >
        <path
          d={outline}
          fill={paper}
          stroke={edge}
          strokeWidth={edgeWidth}
          strokeDasharray={edgeDash}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="stamp__face" style={{ inset: inset ?? notch * 2.2 }}>
        {children}
      </div>
    </div>
  );
}
