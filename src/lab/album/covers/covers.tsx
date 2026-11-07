import { contact, person } from "@/lab/shared/resume";
import { Postmark } from "@/lab/shared/stamps/postmark";
import { RubberStamp } from "@/lab/shared/stamps/rubber-stamp";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import { AlbumHeader } from "../shared/album-header";
import { CollectionStamp } from "../shared/collection-stamp";
import { sections, type CollectionItem } from "../shared/collection";
import { stampColour } from "../shared/colours";
import "./covers.css";

const SECTION_STAMPS: Record<string, string> = {
  experience: "Delivered",
  projects: "Shipped",
  "off-hours": "Personal",
};

type CoverProps = {
  item: CollectionItem;
  sectionId: string;
  sectionTitle: string;
  theme: string;
  scheme: string;
  rotate: number;
  hasPostmark: boolean;
};

function Cover({ item, sectionId, sectionTitle, theme, scheme, rotate, hasPostmark }: CoverProps) {
  const isCurrent = item.period.endsWith("now");

  return (
    <article className="cover" style={{ rotate: `${rotate}deg` }}>
      <p className="cover__from">
        From the desk of {person.name}
        <br />
        {sectionTitle} · No. {item.number}
      </p>
      <div className="cover__corner">
        <CollectionStamp
          item={item}
          colour={stampColour(scheme, theme, item.number)}
          width={68}
          showTitle={false}
        />
        {hasPostmark && (
          <Postmark
            className="cover__postmark"
            label={sectionTitle}
            middle={item.year}
            size={64}
            waves={3}
          />
        )}
      </div>
      <div className="cover__address">
        <p className="cover__to">{item.title}</p>
        <p>{item.place}</p>
        <p className="cover__period">{item.period}</p>
      </div>
      <p className="cover__detail">{item.detail}</p>
      <RubberStamp className="cover__rubber" colour="var(--alb-red)" rotate={-6}>
        {isCurrent ? "Current" : SECTION_STAMPS[sectionId]}
      </RubberStamp>
    </article>
  );
}

export function Covers({ values }: VersionProps) {
  const theme = String(values.theme);
  const scheme = String(values.colours);
  const tilt = Number(values.tilt);
  const hasPostmark = values.postmark === "on";

  return (
    <div className="alb covers" data-theme={theme}>
      <div className="alb__inner">
        <AlbumHeader />

        {sections.map((section) => (
          <section key={section.id} className="covers__section">
            <div className="alb-label">
              <h2>{section.title}</h2>
              <span>
                {section.span} · {section.items.length} covers
              </span>
            </div>
            <div className="covers__grid">
              {section.items.map((item, index) => (
                <Cover
                  key={item.id}
                  item={item}
                  sectionId={section.id}
                  sectionTitle={section.title}
                  theme={theme}
                  scheme={scheme}
                  rotate={tilt * (index % 2 === 0 ? -1 : 1)}
                  hasPostmark={hasPostmark}
                />
              ))}
            </div>
          </section>
        ))}

        <section className="covers__section">
          <div className="alb-label">
            <h2>Write back</h2>
            <span>Postage on me</span>
          </div>
          <article className="cover cover--reply">
            <p className="cover__from">Return to sender</p>
            <div className="cover__corner">
              <Stamp
                width={68}
                height={83}
                paper="transparent"
                edge="var(--alb-muted)"
                edgeDash="3 3"
              >
                <span className="cover__place-stamp">Your stamp here</span>
              </Stamp>
            </div>
            <div className="cover__address">
              <p className="cover__to">To: {person.name}</p>
              <a className="cover__email" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <p className="cover__links">
                {contact.links.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </p>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
