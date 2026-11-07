import { useId, type CSSProperties } from "react";
import "./stamps.css";

type PostmarkProps = {
  label: string;
  middle: string;
  size?: number;
  waves?: number;
  className?: string;
  style?: CSSProperties;
};

export function Postmark({ label, middle, size = 64, waves = 0, className, style }: PostmarkProps) {
  const arcId = useId();
  const r = size / 2;
  const textRadius = r - size * 0.17;
  const waveLength = waves > 0 ? size * 1.6 : 0;
  const waveGap = size * 0.14;
  const waveTop = r - ((waves - 1) * waveGap) / 2;

  return (
    <svg
      className={`postmark ${className ?? ""}`}
      style={style}
      viewBox={`-1 -1 ${size + waveLength + 2} ${size + 2}`}
      width={size + waveLength + 2}
      height={size + 2}
      aria-hidden="true"
    >
      <defs>
        <path
          id={arcId}
          d={`M ${r - textRadius} ${r} A ${textRadius} ${textRadius} 0 0 1 ${r + textRadius} ${r}`}
        />
      </defs>
      <circle cx={r} cy={r} r={r - 0.5} fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle
        cx={r}
        cy={r}
        r={r - size * 0.09}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
      />
      <text className="postmark__label" style={{ fontSize: size * 0.11 }}>
        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
          {label}
        </textPath>
      </text>
      <text
        className="postmark__middle"
        x={r}
        y={r + size * 0.12}
        textAnchor="middle"
        style={{ fontSize: size * 0.24 }}
      >
        {middle}
      </text>
      {Array.from({ length: waves }, (_, index) => {
        const y = waveTop + index * waveGap;
        const step = size * 0.2;
        const segments = Math.round(waveLength / step);
        const d = Array.from(
          { length: segments },
          (_, segment) => `q ${step / 2} ${segment % 2 === 0 ? -3 : 3} ${step} 0`,
        ).join(" ");

        return (
          <path
            key={index}
            d={`M ${size + 4} ${y} ${d}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}
