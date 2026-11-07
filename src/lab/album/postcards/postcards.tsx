import { useState } from "react";
import { contact, person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { AlbumHeader } from "../shared/album-header";
import { CollectionStamp } from "../shared/collection-stamp";
import { sections, type CollectionItem } from "../shared/collection";
import { stampColour } from "../shared/colours";
import "./postcards.css";

type PostcardProps = {
  item: CollectionItem;
  sectionTitle: string;
  theme: string;
  scheme: string;
  rotate: number;
};

function Postcard({ item, sectionTitle, theme, scheme, rotate }: PostcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const colour = stampColour(scheme, theme, item.number);

  return (
    <button
      type="button"
      className="postcard"
      data-flipped={isFlipped || undefined}
      style={{ rotate: `${rotate}deg` }}
      aria-label={`${item.title}, flip the card`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <span className="postcard__inner">
        <span className="postcard__side postcard__back">
          <span className="postcard__heading">Post card</span>
          <span className="postcard__message">
            <span className="postcard__kicker">
              {sectionTitle} · No. {item.number}
            </span>
            <span>{item.detail}</span>
            <span className="postcard__sign">— {person.name}</span>
          </span>
          <span className="postcard__address">
            <CollectionStamp
              className="postcard__stamp"
              item={item}
              colour={colour}
              width={58}
              showTitle={false}
            />
            <span className="postcard__line postcard__line--strong">{item.title}</span>
            <span className="postcard__line">{item.place}</span>
            <span className="postcard__line">{item.period}</span>
          </span>
        </span>
        <span
          className="postcard__side postcard__front"
          style={{ background: colour.paper, color: colour.text }}
        >
          <span className="postcard__big">{item.value}</span>
          <span className="postcard__front-title">{item.title}</span>
          <span className="postcard__greetings">Greetings from {person.name}</span>
        </span>
      </span>
    </button>
  );
}

export function Postcards({ values }: VersionProps) {
  const theme = String(values.theme);
  const scheme = String(values.colours);
  const tilt = Number(values.tilt);

  return (
    <div className="alb postcards" data-theme={theme} data-lines={values.lines}>
      <div className="alb__inner">
        <AlbumHeader />

        {sections.map((section) => (
          <section key={section.id} className="postcards__section">
            <div className="alb-label">
              <h2>{section.title}</h2>
              <span>{section.span} · click a card to turn it over</span>
            </div>
            <div className="postcards__grid">
              {section.items.map((item, index) => (
                <Postcard
                  key={item.id}
                  item={item}
                  sectionTitle={section.title}
                  theme={theme}
                  scheme={scheme}
                  rotate={tilt * (index % 2 === 0 ? -1 : 1)}
                />
              ))}
            </div>
          </section>
        ))}

        <section className="postcards__section">
          <div className="alb-label">
            <h2>Write back</h2>
            <span>Any card will do</span>
          </div>
          <div className="postcard postcard--static">
            <span className="postcard__side postcard__back">
              <span className="postcard__heading">Post card</span>
              <span className="postcard__message">
                <span className="postcard__kicker">Reply</span>
                <span>Say hello, ask about work, or recommend a stamp.</span>
              </span>
              <span className="postcard__address">
                <span className="postcard__line postcard__line--strong">{person.name}</span>
                <a className="postcard__line postcard__email" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <span className="postcard__line postcard__links">
                  {contact.links.map((link) => (
                    <a key={link.label} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                </span>
              </span>
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
