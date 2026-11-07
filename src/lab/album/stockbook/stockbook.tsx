import type { CSSProperties } from "react";
import type { VersionProps } from "../../version-props";
import { AlbumContact, AlbumHeader } from "../shared/album-header";
import { CollectionStamp } from "../shared/collection-stamp";
import { sections } from "../shared/collection";
import { stampColour } from "../shared/colours";
import "./stockbook.css";

export function Stockbook({ values }: VersionProps) {
  const theme = String(values.theme);
  const scheme = String(values.colours);
  const size = Number(values.size);
  const style = { "--stockbook-tilt": `${values.tilt}deg` } as CSSProperties;

  return (
    <div className="alb stockbook" data-theme={theme} style={style}>
      <div className="alb__inner">
        <AlbumHeader />

        <div className="stockbook__page">
          {sections.map((section) => (
            <section key={section.id} className="stockbook__section">
              <div className="alb-label">
                <h2>{section.title}</h2>
                <span>
                  {section.span} · {section.items.length} stamps
                </span>
              </div>
              <ul className="stockbook__row">
                {section.items.map((item, index) => (
                  <li
                    key={item.id}
                    className="stockbook__slot"
                    data-tilt={index % 2 === 0 ? "left" : "right"}
                  >
                    <div className="stockbook__mount">
                      <CollectionStamp
                        className="stockbook__stamp"
                        item={item}
                        colour={stampColour(scheme, theme, item.number)}
                        width={size}
                      />
                    </div>
                    <p className="stockbook__caption">
                      <span className="stockbook__number">
                        No. {item.number} · {item.period}
                      </span>
                      <span className="alb-muted">{item.place}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="stockbook__section">
            <div className="alb-label">
              <h2>Missing</h2>
              <span>A letter from you</span>
            </div>
            <AlbumContact />
          </section>
        </div>
      </div>
    </div>
  );
}
