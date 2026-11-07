import type { CSSProperties, ReactNode } from "react";
import { useSceneScale } from "../../shared/use-scene-scale";
import "./sketch.css";

export const STYLES = ["pencil", "blueprint", "wireframe"] as const;

type SketchPageProps = {
  look: string;
  wobble: number;
  version: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

// The page around every version: the sketch style, its background and the wobble filter
export function SketchPage({ look, wobble, version, className, style, children }: SketchPageProps) {
  return (
    <main
      className={`wsk-page ${className ?? ""}`}
      data-look={look}
      data-version={version}
      data-wobble={wobble > 0 || undefined}
      style={style}
    >
      <svg className="wsk-filters" aria-hidden="true" width="0" height="0">
        <filter id="wsk-wobble" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" />
          <feDisplacementMap
            in="SourceGraphic"
            scale={wobble}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      {children}
    </main>
  );
}

// Scales a fixed-size scene down to fit the window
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
    <div className="wsk-fit" style={{ width: width * scale, height: height * scale }}>
      <div className="wsk-fit__inner" style={{ width, height, scale: String(scale) }}>
        {children}
      </div>
    </div>
  );
}
