import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import { Postmark } from "@/lab/shared/stamps/postmark";
import { RubberStamp } from "@/lab/shared/stamps/rubber-stamp";
import type { VersionProps } from "../../version-props";
import { INKS } from "../../album/shared/colours";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./rally.css";

const RALLY_INKS: Record<string, string> = {
  red: INKS.red,
  blue: INKS.blue,
  ink: INKS.ink,
};

const IMPRESSION_TILTS = [-12, 8, -5, 14, -9];

export function Rally({ values }: VersionProps) {
  const [collected, setCollected] = useState<SectionId[]>([]);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const isComplete = collected.length === STAMP_SECTIONS.length;
  const postage = STAMP_SECTIONS[2];
  const style = { "--rally-ink": RALLY_INKS[String(values.ink)] ?? INKS.red } as CSSProperties;

  function close() {
    if (activeId !== null) {
      setCollected((current) => (current.includes(activeId) ? current : [...current, activeId]));
    }

    setActiveId(null);
  }

  return (
    <div className="obj rally" data-card={values.card} style={style}>
      <div className="rally__stage">
        <article className="rally__card">
          <header className="rally__head">
            <div>
              <p className="rally__kicker">Stamp rally · 2026</p>
              <h1 className="rally__title">{person.name}</h1>
              <p className="rally__sub">Visit all five. Collect all five.</p>
            </div>
            {postage && <PhotoStamp className="rally__postage" section={postage} width={58} />}
          </header>

          <ol className="rally__spots">
            {STAMP_SECTIONS.map((section, index) => {
              const isCollected = collected.includes(section.id);

              return (
                <li key={section.id}>
                  <button
                    type="button"
                    className="rally__spot"
                    data-collected={isCollected || undefined}
                    aria-label={`${section.title}${isCollected ? ", collected" : ""}`}
                    onClick={() => setActiveId(section.id)}
                  >
                    <span className="rally__ring">
                      {isCollected ? (
                        <Postmark
                          className="rally__impression"
                          style={{ rotate: `${IMPRESSION_TILTS[index] ?? 0}deg` }}
                          label={`${section.title} · ${person.name}`}
                          middle={section.number}
                          size={78}
                        />
                      ) : (
                        <span className="rally__empty">{section.number}</span>
                      )}
                    </span>
                    <span className="rally__spot-title">{section.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <footer className="rally__foot">
            <span>
              {collected.length} / {STAMP_SECTIONS.length} collected
            </span>
            <span>Prize on completion: a reply within a week</span>
          </footer>

          {isComplete && (
            <RubberStamp className="rally__complete" colour="var(--rally-ink)" rotate={-10}>
              Complete
            </RubberStamp>
          )}
        </article>
        <p className="obj-hint">Open a section to collect its stamp</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={close} />
    </div>
  );
}
