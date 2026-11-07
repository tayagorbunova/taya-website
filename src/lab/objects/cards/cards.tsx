import { useState, type CSSProperties } from "react";
import type { VersionProps } from "../../version-props";
import { Loupe } from "../shared/loupe";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { sectionSummary } from "../shared/section-summary";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./cards.css";

const TILTS = [0, -1, 0.7, -0.5, 1];

export function Cards({ values }: VersionProps) {
  const [order, setOrder] = useState<SectionId[]>(STAMP_SECTIONS.map((section) => section.id));
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const hasLoupe = values.loupe === "on";
  const style = {
    "--cards-offset": `${values.offset}px`,
    "--cards-tilt": `${values.tilt}deg`,
  } as CSSProperties;
  const topIndex = STAMP_SECTIONS.findIndex((section) => section.id === order[0]);

  function showNext() {
    setOrder(([first, ...rest]) => (first ? [...rest, first] : rest));
  }

  function showPrevious() {
    setOrder((current) => [...current.slice(-1), ...current.slice(0, -1)]);
  }

  return (
    <div className="obj cards" data-card={values.card} style={style}>
      <div className="cards__stage">
        <div className="cards__deck">
          {STAMP_SECTIONS.map((section) => {
            const depth = order.indexOf(section.id);
            const isTop = depth === 0;

            return (
              <article
                key={section.id}
                className="cards__card"
                data-top={isTop || undefined}
                style={
                  {
                    "--depth": depth,
                    "--tilt": TILTS[depth] ?? 0,
                    zIndex: 10 - depth,
                  } as CSSProperties
                }
                aria-hidden={!isTop}
                onClick={isTop ? showNext : undefined}
              >
                <div className="cards__strip">
                  <button
                    type="button"
                    className="obj-stamp-button"
                    tabIndex={isTop ? 0 : -1}
                    aria-label={`Open ${section.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveId(section.id);
                    }}
                  >
                    <Loupe isEnabled={hasLoupe && isTop}>
                      <PhotoStamp section={section} width={96} />
                    </Loupe>
                  </button>
                </div>
                <div className="cards__text">
                  <p className="cards__number">No. {section.number}</p>
                  <h2 className="cards__title">{section.title}</h2>
                  <ul className="cards__summary">
                    {sectionSummary(section.id).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="cards__open"
                    tabIndex={isTop ? 0 : -1}
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveId(section.id);
                    }}
                  >
                    Read more
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="cards__controls">
          <button type="button" className="obj-button" onClick={showPrevious}>
            Previous
          </button>
          <span className="cards__count">
            {topIndex + 1} / {STAMP_SECTIONS.length}
          </span>
          <button type="button" className="obj-button" onClick={showNext}>
            Next card
          </button>
        </div>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
