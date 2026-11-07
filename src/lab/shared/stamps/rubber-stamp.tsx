import type { CSSProperties, PropsWithChildren } from "react";
import "./stamps.css";

type RubberStampProps = PropsWithChildren<{
  colour?: string;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}>;

export function RubberStamp({
  colour = "currentColor",
  rotate = -6,
  className,
  style,
  children,
}: RubberStampProps) {
  return (
    <span
      className={`rubber-stamp ${className ?? ""}`}
      style={{ color: colour, rotate: `${rotate}deg`, ...style }}
    >
      {children}
    </span>
  );
}
