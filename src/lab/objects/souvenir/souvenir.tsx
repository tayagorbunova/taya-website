import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import { Loupe } from "../shared/loupe";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import { useFitScale } from "../shared/use-fit-scale";
import "./souvenir.css";

const SHEET_WIDTH = 736;
const STAMP_WIDTH = 84;
const STAMP_HEIGHT = Math.round(STAMP_WIDTH * 1.25);

const SLOTS = [
  { x: 432, y: 56, r: 6 },
  { x: 528, y: 56, r: -5 },
  { x: 624, y: 56, r: 4 },
  { x: 480, y: 176, r: -7 },
  { x: 576, y: 176, r: 5 },
];

export function Souvenir({ values }: VersionProps) {
  const [torn, setTorn] = useState<SectionId[]>([]);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const { ref, scale } = useFitScale(SHEET_WIDTH);
  const hasLoupe = values.loupe === "on";
  const style = {
    "--souvenir-name": `${values.name}rem`,
    "--souvenir-scale": scale,
  } as CSSProperties;

  function tear(id: SectionId) {
    setTorn((current) => (current.includes(id) ? current : [...current, id]));
    setActiveId(id);
  }

  return (
    <div className="obj souvenir" data-sheet={values.sheet} style={style}>
      <div className="souvenir__stage" ref={ref}>
        <div className="souvenir__frame">
          <div className="souvenir__sheet">
            <p className="souvenir__micro souvenir__micro--top">
              <span>{person.name} · Souvenir sheet · 2026</span>
              <span>No. 001</span>
            </p>
            <h1 className="souvenir__name">{person.name}</h1>
            <p className="souvenir__role">{person.role}</p>
            <p className="souvenir__intro">{person.intro}</p>

            {STAMP_SECTIONS.map((section, index) => {
              const slot = SLOTS[index] ?? { x: 0, y: 0, r: 0 };
              const isTorn = torn.includes(section.id);

              return (
                <div
                  key={section.id}
                  className="souvenir__slot"
                  style={{ left: slot.x, top: slot.y, "--r": `${slot.r}deg` } as CSSProperties}
                >
                  <Stamp
                    className="souvenir__hole"
                    width={STAMP_WIDTH}
                    height={STAMP_HEIGHT}
                    paper="var(--obj-bg)"
                    edge="rgb(0 0 0 / 18%)"
                    edgeDash="2 2"
                  />
                  <button
                    type="button"
                    className="obj-stamp-button souvenir__stamp"
                    data-torn={isTorn || undefined}
                    aria-label={`Open ${section.title}`}
                    onClick={() => tear(section.id)}
                  >
                    <span className="obj-label">
                      {isTorn ? section.title : `Tear off: ${section.title}`}
                    </span>
                    <Loupe isEnabled={hasLoupe}>
                      <PhotoStamp section={section} width={STAMP_WIDTH} />
                    </Loupe>
                  </button>
                </div>
              );
            })}

            <p className="souvenir__micro souvenir__micro--bottom">
              <span>Five stamps · Perforated by hand</span>
              <span>Not valid for postage</span>
            </p>
          </div>
        </div>
        <p className="obj-hint">Tear off a stamp to open it</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
