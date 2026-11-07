import type { CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import { AlbumContact, AlbumHeader } from "../shared/album-header";
import { CollectionStamp } from "../shared/collection-stamp";
import { sections } from "../shared/collection";
import { stampColour } from "../shared/colours";
import "./printed.css";

const EMPTY_SLOTS: Record<string, { year: string; caption: string }> = {
  experience: { year: "2026", caption: "Reserved for your company" },
  projects: { year: "Soon", caption: "Next project, in progress" },
  "off-hours": { year: "—", caption: "Something new, pending" },
};

export function Printed({ values }: VersionProps) {
  const theme = String(values.theme);
  const scheme = String(values.colours);
  const size = Number(values.size);
  const height = Math.round(size * 1.22);
  const hasEmpty = values.empty === "on";
  const style = {
    "--printed-frame-width": `${size + 20}px`,
    "--printed-frame-height": `${height + 20}px`,
  } as CSSProperties;

  return (
    <div className="alb printed" data-theme={theme} style={style}>
      <div className="alb__inner">
        <AlbumHeader />

        <div className="printed__pages">
          {sections.map((section, pageIndex) => {
            const empty = EMPTY_SLOTS[section.id];

            return (
              <section key={section.id} className="printed__page">
                <header className="printed__head">
                  <p className="printed__country">{person.name}</p>
                  <h2 className="printed__title">{section.title}</h2>
                  <p className="printed__span">{section.span}</p>
                </header>
                <div className="printed__grid">
                  {section.items.map((item) => (
                    <figure key={item.id} className="printed__box">
                      <div className="printed__frame">
                        <CollectionStamp
                          item={item}
                          colour={stampColour(scheme, theme, item.number)}
                          width={size}
                        />
                        <span className="printed__mount" aria-hidden="true" />
                      </div>
                      <figcaption className="printed__caption">
                        <span className="printed__year">{item.year}</span>
                        <span className="printed__item">{item.title}</span>
                        <span className="alb-muted">{item.place}</span>
                      </figcaption>
                    </figure>
                  ))}
                  {hasEmpty && empty && (
                    <figure className="printed__box printed__box--empty">
                      <div className="printed__frame">
                        <Stamp
                          width={size}
                          height={height}
                          paper="transparent"
                          edge="var(--alb-soft-rule)"
                          edgeDash="3 3"
                        >
                          <span className="printed__ghost">?</span>
                        </Stamp>
                      </div>
                      <figcaption className="printed__caption">
                        <span className="printed__year">{empty.year}</span>
                        <span className="printed__item">{empty.caption}</span>
                      </figcaption>
                    </figure>
                  )}
                </div>
                <footer className="printed__foot">
                  <span>Page {pageIndex + 1}</span>
                  <span>Printed in-house</span>
                </footer>
              </section>
            );
          })}

          <section className="printed__page printed__page--contact">
            <header className="printed__head">
              <p className="printed__country">{person.name}</p>
              <h2 className="printed__title">Correspondence</h2>
            </header>
            <AlbumContact />
          </section>
        </div>
      </div>
    </div>
  );
}
