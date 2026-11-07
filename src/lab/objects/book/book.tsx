import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { INKS } from "../../album/shared/colours";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./book.css";

const COVERS = {
  yellow: INKS.yellow,
  red: INKS.red,
  blue: INKS.blue,
  ink: INKS.ink,
};

type Cover = keyof typeof COVERS;

function isCover(value: string): value is Cover {
  return value in COVERS;
}

export function Book({ values }: VersionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pickedCover, setPickedCover] = useState<Cover | null>(null);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const defaultCover = String(values.cover);
  const cover = pickedCover ?? (isCover(defaultCover) ? defaultCover : "yellow");
  const size = Number(values.size);
  const style = {
    "--book-cover": COVERS[cover],
    "--book-blur": `${values.blur}px`,
    "--book-speed": `${values.speed}ms`,
  } as CSSProperties;

  return (
    <div className="obj book" data-open={isOpen || undefined} data-cover={cover} style={style}>
      <div className="book__stage">
        <div className="book__object">
          <div className="book__board" aria-hidden="true" />
          <ul className="book__stamps">
            {STAMP_SECTIONS.map((section, index) => (
              <li
                key={section.id}
                className="book__stamp"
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
          <button
            type="button"
            className="book__cover"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close the book" : "Open the book"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="book__cover-front">
              <span className="book__mark" aria-hidden="true">
                ✳
              </span>
              <span className="book__title">Things I collected</span>
              <span className="book__subtitle">Taya · 2019–2026</span>
            </span>
            <span className="book__cover-back">
              <span className="book__plate">
                <span className="book__plate-kicker">Ex libris</span>
                <span className="book__plate-name">{person.name}</span>
                <span className="book__plate-role">{person.role}</span>
                <span className="book__plate-intro">{person.intro}</span>
              </span>
            </span>
          </button>
        </div>

        <div className="book__swatches" role="group" aria-label="Cover colour">
          {(Object.keys(COVERS) as Cover[]).map((name) => (
            <button
              key={name}
              type="button"
              className="book__swatch"
              aria-label={`${name} cover`}
              aria-pressed={cover === name}
              style={{ background: COVERS[name] }}
              onClick={() => setPickedCover(name)}
            />
          ))}
        </div>
        <p className="obj-hint">
          {isOpen ? "Pick a stamp, or click the cover to close" : "Click the book to open it"}
        </p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
