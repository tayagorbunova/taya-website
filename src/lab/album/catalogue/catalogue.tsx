import { contact, person, skills } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { CollectionStamp } from "../shared/collection-stamp";
import { sections, type CollectionItem } from "../shared/collection";
import { stampColour } from "../shared/colours";
import "./catalogue.css";

const SECTION_NOTES: Record<string, string> = {
  experience: "Issued in three printings. Each one perforated more neatly than the last.",
  projects: "Small runs, printed at home. Some still drying.",
  "off-hours": "Not issued for professional use. Collected anyway.",
};

function condition(item: CollectionItem) {
  if (item.period.endsWith("now")) {
    return "Mint, in use";
  }

  if (item.period === "Ongoing") {
    return "Well loved";
  }

  return item.number <= 3 ? "Used, very fine" : "Fine";
}

export function Catalogue({ values }: VersionProps) {
  const theme = String(values.theme);
  const scheme = String(values.colours);
  const size = Number(values.size);

  return (
    <div className="alb catalogue" data-theme={theme} data-columns={values.columns}>
      <div className="alb__inner">
        <header className="catalogue__head">
          <p className="catalogue__kicker">The specialised catalogue of</p>
          <h1 className="alb-header__name">{person.name}</h1>
          <div className="catalogue__meta">
            <p className="catalogue__role">{person.role}</p>
            <p>First edition, 2026 · Prices on request</p>
          </div>
          <p className="catalogue__intro">{person.intro}</p>
        </header>

        <div className="catalogue__body">
          {sections.map((section) => (
            <section key={section.id} className="catalogue__section">
              <h2 className="catalogue__section-title">
                {section.title} <span>{section.span}</span>
              </h2>
              <p className="catalogue__note">{SECTION_NOTES[section.id]}</p>
              <ul className="catalogue__entries">
                {section.items.map((item) => (
                  <li
                    key={item.id}
                    className="catalogue__entry"
                    style={{ gridTemplateColumns: `${size}px minmax(0, 1fr)` }}
                  >
                    <CollectionStamp
                      item={item}
                      colour={stampColour(scheme, theme, item.number)}
                      width={size}
                      showTitle={false}
                    />
                    <div className="catalogue__text">
                      <p className="catalogue__line">
                        <strong>T{item.number}</strong>
                        <span className="catalogue__year">{item.year}</span>
                        <span className="catalogue__title">{item.title}</span>
                      </p>
                      <p className="alb-muted">
                        {item.place} · {item.period}
                      </p>
                      <p>{item.detail}</p>
                      <p className="catalogue__condition">
                        <span>Condition</span> {condition(item)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="catalogue__section">
            <h2 className="catalogue__section-title">
              Varieties <span>Tools</span>
            </h2>
            <p>{skills.join(", ")}.</p>
          </section>

          <section className="catalogue__section">
            <h2 className="catalogue__section-title">
              Enquiries <span>Replies within a week</span>
            </h2>
            <a className="catalogue__email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p className="catalogue__links">
              {contact.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </p>
          </section>
        </div>

        <p className="catalogue__footnote">
          All entries are genuine. Colours may vary between printings and screens.
        </p>
      </div>
    </div>
  );
}
