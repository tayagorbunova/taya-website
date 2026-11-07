import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { INKS } from "../../album/shared/colours";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./accordion.css";

const COVERS: Record<string, string> = {
  ink: INKS.ink,
  indigo: "#25306a",
  red: INKS.red,
};

const SEALS: Record<string, string> = {
  red: "#d22f1e",
  blue: INKS.blue,
};

const SEAL_TILTS = [-6, 4, -3, 7, -5];

export function Accordion({ values }: VersionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const style = {
    "--acc-cover": COVERS[String(values.cover)] ?? INKS.ink,
    "--acc-seal": SEALS[String(values.seal)] ?? SEALS.red,
    "--acc-fold": `${values.fold}deg`,
    "--acc-panels": STAMP_SECTIONS.length + 1,
  } as CSSProperties;

  return (
    <div className="obj accordion" data-open={isOpen || undefined} style={style}>
      <div className="accordion__stage">
        <div className="accordion__scroller">
          <div className="accordion__book">
            <button
              type="button"
              className="accordion__panel accordion__cover"
              style={{ "--i": 0 } as CSSProperties}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Fold the book" : "Unfold the book"}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="accordion__slip">
                {person.name}
                <small>Collected, 2019–2026</small>
              </span>
            </button>
            {STAMP_SECTIONS.map((section, index) => (
              <button
                key={section.id}
                type="button"
                className="accordion__panel accordion__page"
                style={
                  {
                    "--i": index + 1,
                    "--seal-tilt": `${SEAL_TILTS[index] ?? 0}deg`,
                  } as CSSProperties
                }
                tabIndex={isOpen ? 0 : -1}
                aria-label={`Open ${section.title}`}
                onClick={() => setActiveId(section.id)}
              >
                <span className="accordion__number">{section.number}</span>
                <span className="accordion__vertical">{section.title}</span>
                <span className="accordion__seal" aria-hidden="true">
                  <span>{section.number}</span>
                  <small>{person.name}</small>
                </span>
                <span className="accordion__photo">
                  <PhotoStamp section={section} width={50} />
                </span>
                <span className="accordion__date">{section.micro}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="obj-hint">
          {isOpen ? "Pick a page, or click the cover to fold it" : "Click the book to unfold it"}
        </p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
