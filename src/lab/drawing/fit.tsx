import type { ReactNode } from "react";
import { useSceneScale } from "../shared/use-scene-scale";

// Scales a fixed-size sheet down to fit the window
export function Fit({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  const scale = useSceneScale(width, height);

  return (
    <div className="dr-fit" style={{ width: width * scale, height: height * scale }}>
      <div className="dr-fit__inner" style={{ width, height, scale: String(scale) }}>
        {children}
      </div>
    </div>
  );
}
