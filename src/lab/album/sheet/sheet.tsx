import { useState } from "react";
import { person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { AlbumContact, AlbumHeader } from "../shared/album-header";
import { CollectionStamp } from "../shared/collection-stamp";
import { sections } from "../shared/collection";
import { INKS, stampColour } from "../shared/colours";
import "./sheet.css";

const REGISTRATION = [INKS.red, INKS.blue, INKS.yellow, INKS.ink];

export function Sheet({ values }: VersionProps) {
  const theme = String(values.theme);
  const scheme = String(values.colours);
  const size = Number(values.size);
  const hasMargins = values.margins === "on";
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="alb sheet" data-theme={theme}>
      <div className="alb__inner">
        <AlbumHeader />

        {sections.map((section, sheetIndex) => (
          <section key={section.id} className="sheet__section">
            <div className="alb-label">
              <h2>{section.title}</h2>
              <span>
                Sheet {sheetIndex + 1} of {sections.length}
              </span>
            </div>
            <div className="sheet__layout">
              <div className="sheet__paper" data-margins={hasMargins || undefined}>
                {hasMargins && (
                  <p className="sheet__margin">
                    {person.name} · {section.title} · {section.span}
                  </p>
                )}
                <div className="sheet__body">
                  {hasMargins && (
                    <div className="sheet__marks" aria-hidden="true">
                      {REGISTRATION.map((colour) => (
                        <span key={colour} className="sheet__dot" style={{ background: colour }} />
                      ))}
                    </div>
                  )}
                  <div className="sheet__stamps">
                    {section.items.map((item) => (
                      <div
                        key={item.id}
                        className="sheet__cell"
                        data-active={active === item.id || undefined}
                        onPointerEnter={() => setActive(item.id)}
                        onPointerLeave={() => setActive(null)}
                      >
                        <CollectionStamp
                          item={item}
                          colour={stampColour(scheme, theme, item.number)}
                          width={size}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {hasMargins && (
                  <p className="sheet__margin sheet__margin--bottom">
                    <span>Plate {section.items[0]?.year ?? ""}A</span>
                    <span>Not valid for postage</span>
                  </p>
                )}
              </div>

              <ol className="sheet__legend">
                {section.items.map((item) => (
                  <li
                    key={item.id}
                    className="sheet__entry"
                    data-active={active === item.id || undefined}
                    onPointerEnter={() => setActive(item.id)}
                    onPointerLeave={() => setActive(null)}
                  >
                    <span className="sheet__entry-number">No. {item.number}</span>
                    <div>
                      <h3 className="sheet__entry-title">{item.title}</h3>
                      <p className="alb-muted">
                        {item.place} · {item.period}
                      </p>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}

        <section className="sheet__section">
          <div className="alb-label">
            <h2>Order more</h2>
            <span>Enquiries</span>
          </div>
          <AlbumContact />
        </section>
      </div>
    </div>
  );
}
