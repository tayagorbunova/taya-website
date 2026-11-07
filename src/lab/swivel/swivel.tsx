import type { CSSProperties, ReactNode } from "react";
import { jobs, person, projects } from "@/lab/shared/resume";
import { STAMPS, Stamp } from "../shared/stamp";
import { useHoverOpen } from "../shared/use-hover-open";
import { useSceneScale } from "../shared/use-scene-scale";
import type { Values } from "../types";
import "./swivel.css";

const SCENES: Record<string, { width: number; height: number }> = {
  "swatch-book": { width: 480, height: 560 },
  "fan-deck": { width: 560, height: 440 },
  darkroom: { width: 520, height: 600 },
};

const VELLUMS: Record<string, string> = {
  red: "#f23a2e",
  cobalt: "#2f55f0",
  lemon: "#f7d21b",
  mint: "#34c793",
};

const BACKGROUNDS: Record<string, string> = {
  "pale blue": "#8fb2d0",
  stone: "#cfcac1",
  white: "#f4f3f0",
};

const CARD_TEXT: Record<string, ReactNode> = {
  about: <p>{person.intro}</p>,
  resume: (
    <ul>
      {jobs.map((job) => (
        <li key={job.from}>
          <span>
            {job.from}–{job.to ?? "now"}
          </span>
          {job.role}
        </li>
      ))}
    </ul>
  ),
  projects: (
    <ul>
      {projects.map((project) => (
        <li key={project.name}>
          <span>{project.year}</span>
          {project.name}
        </li>
      ))}
    </ul>
  ),
};

type SwivelProps = {
  version: string;
  values: Values;
};

export function Swivel({ version, values }: SwivelProps) {
  const { isOpen, handlers } = useHoverOpen();
  const scene = SCENES[version] ?? SCENES["swatch-book"]!;
  const scale = useSceneScale(scene.width, scene.height);
  const style = {
    "--sw-scale": scale,
    "--sw-scene-w": `${scene.width}px`,
    "--sw-scene-h": `${scene.height}px`,
    "--sw-vellum": VELLUMS[String(values.vellum)] ?? VELLUMS.red,
    "--sw-tint": `${Number(values.tint ?? 82)}%`,
    "--sw-fan": `${Number(values.fan ?? 0)}deg`,
    "--sw-spread": `${Number(values.spread ?? 0)}deg`,
    "--sw-swing": `${Number(values.swing ?? 0)}deg`,
    "--sw-glow": `${Number(values.glow ?? 0)}px`,
    ...(values.background ? { "--sw-bg": BACKGROUNDS[String(values.background)] } : {}),
  } as CSSProperties;
  // Bottom of the stack first; the vellum sits on top
  const cards = [...STAMPS].reverse();

  return (
    <main className="swivel-page" data-version={version} style={style}>
      <div className="swivel-page__frame">
        <div className="swivel-page__scene">
          <div className="swivel" data-open={isOpen || undefined} {...handlers}>
            {cards.map((card, index) => (
              <a
                key={card.id}
                href={`#${card.id}`}
                className="swivel__leaf swivel__card"
                style={{ "--k": index, "--f": 0.5 - index / 3 } as CSSProperties}
                onClick={(event) => event.preventDefault()}
              >
                <span className="swivel__label">
                  0{STAMPS.indexOf(card) + 1} / {card.label}
                </span>
                <div className="swivel__text">{CARD_TEXT[card.id]}</div>
                <span className="swivel__stamp">
                  <Stamp
                    label={card.label}
                    shape={card.shape}
                    colour={card.colour}
                    number={STAMPS.indexOf(card) + 1}
                  />
                </span>
              </a>
            ))}

            <div
              className="swivel__leaf swivel__vellum"
              style={{ "--k": 3, "--f": -0.5 } as CSSProperties}
            >
              <h1 className="swivel__name">Taya Gorbunova.</h1>
              <p className="swivel__role">Senior Frontend Engineer</p>
            </div>

            <span className="swivel__screw" aria-hidden="true" />
          </div>
        </div>
      </div>
    </main>
  );
}
