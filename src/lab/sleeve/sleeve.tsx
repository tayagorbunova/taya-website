import type { CSSProperties } from "react";
import { STAMPS, ShapeMark, Stamp, type Shape } from "../shared/stamp";
import { useHoverOpen } from "../shared/use-hover-open";
import { useSceneScale } from "../shared/use-scene-scale";
import type { Values } from "../types";
import "./sleeve.css";

export type Motion = "slide" | "swing" | "pop";

const SCENE_WIDTH = 440;
const SCENE_HEIGHT = 640;

const CARDS: Record<string, string> = {
  coral: "#ff5a2c",
  teal: "#00917b",
  "slate blue": "#3c5db5",
};

const BOUNCES: Record<string, string> = {
  calm: "cubic-bezier(0.22, 1, 0.36, 1)",
  springy: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  boing: "cubic-bezier(0.3, 2.1, 0.55, 0.9)",
};

const SHEET_SHAPES: Shape[] = ["circle", "triangle", "square", "triangle", "circle", "square"];

function ShapeSheet() {
  const size = 18;
  const gap = 20;

  return (
    <svg className="sleeve__shapes" viewBox="0 0 228 256" aria-hidden="true">
      {Array.from({ length: 7 * 6 }, (_, index) => {
        const column = index % 6;
        const row = Math.floor(index / 6);
        const shape = SHEET_SHAPES[(index + row) % SHEET_SHAPES.length]!;

        return (
          <svg
            key={index}
            x={8 + column * (size + gap)}
            y={8 + row * (size + 18)}
            width={size}
            height={size}
          >
            <ShapeMark shape={shape} size={size} filled={index % 11 === 3} />
          </svg>
        );
      })}
    </svg>
  );
}

type SleeveProps = {
  motion: Motion;
  values: Values;
};

export function Sleeve({ motion, values }: SleeveProps) {
  const { isOpen, handlers } = useHoverOpen();
  const scale = useSceneScale(SCENE_WIDTH, SCENE_HEIGHT);
  const card = CARDS[String(values.card)] ?? CARDS.coral;
  const style = {
    "--sl-scale": scale,
    "--sl-card": card,
    "--sl-frost": `${Number(values.frost ?? 6)}px`,
    "--sl-tilt": `${Number(values.tilt ?? 0)}deg`,
    "--sl-lift": `${Number(values.lift ?? 0)}px`,
    "--sl-swing": `${Number(values.swing ?? 0)}deg`,
    "--sl-peek": `${Number(values.peek ?? 0)}px`,
    "--sl-pop": `${Number(values.pop ?? 0)}px`,
    "--sl-spread": `${Number(values.spread ?? 0)}deg`,
    "--sl-ease": BOUNCES[String(values.bounce)] ?? BOUNCES.springy,
  } as CSSProperties;

  return (
    <main className="sleeve-page" data-motion={motion} style={style}>
      <div className="sleeve-page__frame">
        <div className="sleeve-page__scene">
          <div className="sleeve" data-open={isOpen || undefined} {...handlers}>
            <div className="sleeve__shadow" aria-hidden="true" />
            <div className="sleeve__back" aria-hidden="true" />
            <div className="sleeve__sheet" aria-hidden="true">
              <ShapeSheet />
            </div>

            <nav className="sleeve__stamps" aria-label="Sections">
              {STAMPS.map((stamp, index) => (
                <a
                  key={stamp.id}
                  href={`#${stamp.id}`}
                  className="sleeve__stamp"
                  style={{ "--i": index - 1, "--n": index } as CSSProperties}
                  onClick={(event) => event.preventDefault()}
                >
                  <Stamp
                    label={stamp.label}
                    shape={stamp.shape}
                    colour={stamp.colour}
                    number={index + 1}
                  />
                </a>
              ))}
            </nav>

            <div className="sleeve__card" aria-hidden="true" />

            <div className="sleeve__cover">
              <div className="sleeve__front" aria-hidden="true" />
              <div className="sleeve__band">
                <h1 className="sleeve__name">Taya Gorbunova.</h1>
                <p className="sleeve__role">Senior Frontend Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
