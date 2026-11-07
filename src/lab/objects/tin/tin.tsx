import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { INKS } from "../../album/shared/colours";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./tin.css";

const TINS: Record<string, string> = {
  blue: "#1f47a8",
  red: INKS.red,
  ink: INKS.ink,
};

const CUPS = [
  { x: 50, y: 50, r: 0.3 },
  { x: 27, y: 29, r: -0.8 },
  { x: 73, y: 29, r: 0.6 },
  { x: 27, y: 71, r: 1 },
  { x: 73, y: 71, r: -0.5 },
];

export function Tin({ values }: VersionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const style = {
    "--tin-colour": TINS[String(values.tin)] ?? TINS.blue,
    "--tin-scatter": `${values.scatter}deg`,
  } as CSSProperties;

  return (
    <div className="obj tin" data-open={isOpen || undefined} style={style}>
      <div className="tin__stage">
        <div className="tin__object">
          <div className="tin__inside">
            {STAMP_SECTIONS.map((section, index) => {
              const cup = CUPS[index] ?? { x: 50, y: 50, r: 0 };

              return (
                <div
                  key={section.id}
                  className="tin__cup"
                  style={
                    { "--cx": `${cup.x}%`, "--cy": `${cup.y}%`, "--r": cup.r } as CSSProperties
                  }
                >
                  <button
                    type="button"
                    className="obj-stamp-button tin__stamp"
                    tabIndex={isOpen ? 0 : -1}
                    aria-label={`Open ${section.title}`}
                    onClick={() => setActiveId(section.id)}
                  >
                    <span className="obj-label">{section.title}</span>
                    <PhotoStamp section={section} width={60} />
                  </button>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            className="tin__lid"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Put the lid back" : "Open the tin"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="tin__label">
              <span className="tin__label-mark">✳</span>
              <span className="tin__label-title">{values.label}</span>
              <span className="tin__label-sub">{person.name} · Est. 2019</span>
            </span>
          </button>
        </div>
        <p className="obj-hint">{isOpen ? "No biscuits. Sorry." : "Open the tin"}</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
