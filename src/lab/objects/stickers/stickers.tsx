import { useState, type CSSProperties } from "react";
import type { VersionProps } from "../../version-props";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./stickers.css";

const TILTS = [-1, 0.6, -0.4, 1, -0.7];

export function Stickers({ values }: VersionProps) {
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const size = Number(values.size);
  const style = {
    "--sticker-overlap": `${values.overlap}px`,
    "--sticker-tilt": `${values.tilt}deg`,
  } as CSSProperties;

  return (
    <div className="obj stickers" data-theme={values.theme} style={style}>
      <div className="stickers__row">
        {STAMP_SECTIONS.map((section, index) => (
          <button
            key={section.id}
            type="button"
            className="obj-stamp-button stickers__item"
            style={{ "--tilt": TILTS[index] ?? 0 } as CSSProperties}
            aria-label={`Open ${section.title}`}
            onClick={() => setActiveId(section.id)}
          >
            <span className="obj-label">{section.title}</span>
            <span className="stickers__sticker">
              <PhotoStamp section={section} width={size} />
            </span>
          </button>
        ))}
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
