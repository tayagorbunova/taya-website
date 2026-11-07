import { useState, type CSSProperties } from "react";
import { contact, person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { Loupe } from "../shared/loupe";
import { PhotoStamp } from "../shared/photo-stamp";
import { SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type Ink, type SectionId } from "../shared/stamp-sections";
import "./archive.css";

type Placement = { x: number; y: number; width: number; rotate: number };

const PLACEMENTS: Record<SectionId, Placement> = {
  about: { x: 31, y: 9, width: 220, rotate: -6 },
  experience: { x: 47, y: 28, width: 240, rotate: 5 },
  projects: { x: 70, y: 7, width: 150, rotate: 8 },
  "off-hours": { x: 33, y: 58, width: 140, rotate: -3 },
  contact: { x: 70, y: 52, width: 160, rotate: -8 },
};

const POPS: Record<string, Partial<Record<SectionId, Ink>>> = {
  "yellow + blue": {},
  red: { projects: "red", contact: "paper" },
  none: { projects: "paper", contact: "ink" },
};

export function Archive({ values }: VersionProps) {
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const pops = POPS[String(values.pops)] ?? {};
  const style = { "--obj-halftone": Number(values.halftone) / 100 } as CSSProperties;

  return (
    <div className="obj archive" data-guides={values.guides} style={style}>
      <div className="archive__sheet">
        <div className="archive__guides" aria-hidden="true">
          <span style={{ insetInlineStart: "8%" }} />
          <span style={{ insetInlineStart: "36%" }} />
          <span style={{ insetInlineStart: "64%" }} />
          <span style={{ insetInlineStart: "92%" }} />
          <span className="archive__guide--h" style={{ insetBlockStart: "6%" }} />
          <span className="archive__guide--h" style={{ insetBlockStart: "94%" }} />
        </div>

        <header className="archive__head">
          <p className="archive__micro archive__micro--strong">{person.name}</p>
          <p className="archive__micro">Archive of work, 2019–now</p>
        </header>

        <p className="archive__intro">{person.intro}</p>

        <nav className="archive__index" aria-label="Sections">
          <p className="archive__micro archive__micro--strong">Index</p>
          {STAMP_SECTIONS.map((section) => (
            <button key={section.id} type="button" onClick={() => setActiveId(section.id)}>
              <span>{section.number}</span> {section.title}
            </button>
          ))}
        </nav>

        <div className="archive__stamps">
          {STAMP_SECTIONS.map((section) => {
            const placement = PLACEMENTS[section.id];

            return (
              <button
                key={section.id}
                type="button"
                className="obj-stamp-button archive__stamp"
                style={
                  {
                    "--x": `${placement.x}%`,
                    "--y": `${placement.y}%`,
                    "--rotate": `${placement.rotate}deg`,
                  } as CSSProperties
                }
                aria-label={`Open ${section.title}`}
                onClick={() => setActiveId(section.id)}
              >
                <span className="obj-label">{section.title}</span>
                <Loupe isEnabled={values.loupe === "on"}>
                  <PhotoStamp
                    section={section}
                    width={placement.width}
                    ink={pops[section.id] ?? section.ink}
                  />
                </Loupe>
              </button>
            );
          })}
        </div>

        <footer className="archive__foot">
          <p className="archive__micro">
            {person.role}
            <br />
            {person.status}
          </p>
          <p className="archive__micro archive__micro--end">
            Prints on request
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </footer>
      </div>

      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
