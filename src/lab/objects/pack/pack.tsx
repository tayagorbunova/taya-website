import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { Loupe } from "../shared/loupe";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { sectionSummary } from "../shared/section-summary";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./pack.css";

const ROWS = [STAMP_SECTIONS.slice(0, 3), STAMP_SECTIONS.slice(3)];

export function Pack({ values }: VersionProps) {
  const [isOut, setIsOut] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const hasLoupe = values.loupe === "on";
  const style = {
    "--pack-gloss": Number(values.gloss) / 100,
    "--pack-speed": `${values.speed}ms`,
  } as CSSProperties;

  return (
    <div className="obj pack" data-out={isOut || undefined} data-card={values.card} style={style}>
      <div className="pack__stage">
        <div className="pack__object">
          <div className="pack__strip-card">
            <p className="pack__strip-title">
              <span>Taya</span>
              <span>5 stamps</span>
            </p>
            {ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className="pack__strip">
                {row.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    className="obj-stamp-button"
                    tabIndex={isOut ? 0 : -1}
                    aria-label={`Open ${section.title}`}
                    onClick={() => setActiveId(section.id)}
                  >
                    <span className="obj-label">{section.title}</span>
                    <Loupe isEnabled={hasLoupe && isOut}>
                      <PhotoStamp section={section} width={84} />
                    </Loupe>
                  </button>
                ))}
              </div>
            ))}
          </div>

          <article className="pack__story">
            <p className="pack__kicker">Presentation pack No. 1</p>
            <h1 className="pack__title">{person.name}</h1>
            <p className="pack__role">{person.role}</p>
            <p className="pack__text">{person.intro}</p>
            <ol className="pack__index">
              {STAMP_SECTIONS.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    tabIndex={isOut ? 0 : -1}
                    onClick={() => setActiveId(section.id)}
                  >
                    <span className="pack__index-number">{section.number}</span>
                    <span className="pack__index-title">{section.title}</span>
                    <span className="pack__index-note">{sectionSummary(section.id)[0]}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="pack__issued">Issued 2026 · Printed in-house · {person.status}</p>
          </article>

          <button
            type="button"
            className="pack__sleeve"
            aria-expanded={isOut}
            aria-label="Open the presentation pack"
            onClick={() => setIsOut(true)}
          >
            <span className="pack__sleeve-tab">Open</span>
          </button>
        </div>

        {isOut ? (
          <button type="button" className="obj-button" onClick={() => setIsOut(false)}>
            Put the cards back
          </button>
        ) : (
          <p className="obj-hint">Click the pack to slide the cards out</p>
        )}
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
