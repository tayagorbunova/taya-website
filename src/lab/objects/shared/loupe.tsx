import { useState, type PointerEvent, type PropsWithChildren } from "react";
import "./objects.css";

type LoupeProps = PropsWithChildren<{
  isEnabled: boolean;
  zoom?: number;
  size?: number;
}>;

type Point = { x: number; y: number };

export function Loupe({ isEnabled, zoom = 2.6, size = 132, children }: LoupeProps) {
  const [point, setPoint] = useState<Point | null>(null);

  if (!isEnabled) {
    return <>{children}</>;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const scale = bounds.width / event.currentTarget.offsetWidth || 1;

    setPoint({ x: (event.clientX - bounds.left) / scale, y: (event.clientY - bounds.top) / scale });
  }

  return (
    <div className="loupe" onPointerMove={handlePointerMove} onPointerLeave={() => setPoint(null)}>
      {children}
      {point && (
        <div
          className="loupe__lens"
          aria-hidden="true"
          style={{ left: point.x - size / 2, top: point.y - size / 2, width: size, height: size }}
        >
          <div
            className="loupe__content"
            style={{
              transform: `translate(${size / 2 - point.x * zoom}px, ${size / 2 - point.y * zoom}px) scale(${zoom})`,
            }}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
