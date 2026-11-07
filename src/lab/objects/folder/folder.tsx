import { useState, type CSSProperties } from "react";
import type { VersionProps } from "../../version-props";
import { INKS } from "../../album/shared/colours";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./folder.css";

const FOLDERS: Record<string, string> = {
  ink: INKS.ink,
  green: "#123a32",
  blue: INKS.blue,
  red: INKS.red,
};

export function Folder({ values }: VersionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const size = Number(values.size);
  const style = {
    "--folder-colour": FOLDERS[String(values.folder)] ?? INKS.ink,
    "--folder-lift": `${-Number(values.lift)}%`,
    "--folder-speed": `${values.speed}ms`,
  } as CSSProperties;

  return (
    <div className="obj folder" data-open={isOpen || undefined} style={style}>
      <div className="folder__stage">
        <div className="folder__object">
          <div className="folder__back" aria-hidden="true" />
          <ul className="folder__stamps">
            {STAMP_SECTIONS.map((section, index) => (
              <li
                key={section.id}
                className="folder__stamp"
                style={{ "--i": index } as CSSProperties}
              >
                <button
                  type="button"
                  className="obj-stamp-button"
                  tabIndex={isOpen ? 0 : -1}
                  aria-label={`Open ${section.title}`}
                  onClick={() => setActiveId(section.id)}
                >
                  <span className="obj-label">{section.title}</span>
                  <PhotoStamp section={section} width={size} />
                </button>
              </li>
            ))}
          </ul>
          <div className="folder__pocket" aria-hidden="true">
            <span className="folder__pocket-label">
              Taya
              <small>Collection · 2019–2026</small>
            </span>
          </div>
          <button
            type="button"
            className="folder__flap folder__flap--left"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close the folder" : "Open the folder"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="folder__flap-face">
              <span className="folder__mark">✳</span>
            </span>
          </button>
          <button
            type="button"
            className="folder__flap folder__flap--right"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="folder__flap-face">
              <span className="folder__flap-text">
                Taya
                <small>Things worth keeping</small>
              </span>
            </span>
          </button>
        </div>
        <p className="obj-hint">{isOpen ? "Pull out a stamp" : "Click the folder to open it"}</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
