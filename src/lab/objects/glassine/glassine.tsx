import { useState, type CSSProperties } from "react";
import type { VersionProps } from "../../version-props";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./glassine.css";

const PLACEMENTS = [
  { x: -15, y: -4, r: -1 },
  { x: -4.5, y: 1, r: 0.6 },
  { x: 6, y: -3, r: -0.3 },
  { x: -10, y: 9, r: 0.9 },
  { x: 1.5, y: 10, r: -0.8 },
];

export function Glassine({ values }: VersionProps) {
  const [taken, setTaken] = useState<SectionId[]>([]);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const style = {
    "--glassine-frost": `${values.frost}px`,
    "--glassine-scatter": `${values.scatter}deg`,
  } as CSSProperties;

  function open(id: SectionId) {
    setTaken((current) => (current.includes(id) ? current : [...current, id]));
    setActiveId(id);
  }

  return (
    <div className="obj glassine" data-labels={values.handwriting} style={style}>
      <div className="glassine__stage">
        <div className="glassine__pile">
          {STAMP_SECTIONS.map((section, index) => {
            const placement = PLACEMENTS[index] ?? { x: 0, y: 0, r: 0 };

            return (
              <button
                key={section.id}
                type="button"
                className="glassine__envelope"
                data-taken={taken.includes(section.id) || undefined}
                style={
                  {
                    "--x": `${placement.x}rem`,
                    "--y": `${placement.y}rem`,
                    "--r": placement.r,
                  } as CSSProperties
                }
                aria-label={`Open ${section.title}`}
                onClick={() => open(section.id)}
              >
                <span className="glassine__stamp">
                  <PhotoStamp section={section} width={92} />
                </span>
                <span className="glassine__paper" aria-hidden="true" />
                <span className="glassine__label">
                  {section.title}
                  <small>{section.micro}</small>
                </span>
              </button>
            );
          })}
        </div>
        <p className="obj-hint">Pick an envelope to take its stamp out</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
