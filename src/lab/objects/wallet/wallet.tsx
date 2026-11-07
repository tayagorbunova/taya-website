import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import type { VersionProps } from "../../version-props";
import { INKS } from "../../album/shared/colours";
import { PhotoStamp } from "../shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../shared/stamp-sections";
import "./wallet.css";

const WALLETS: Record<string, string> = {
  ink: INKS.ink,
  red: INKS.red,
  blue: INKS.blue,
  green: INKS.green,
};

export function Wallet({ values }: VersionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const style = {
    "--wallet-colour": WALLETS[String(values.wallet)] ?? INKS.red,
    "--wallet-speed": `${values.speed}ms`,
  } as CSSProperties;

  return (
    <div
      className="obj wallet"
      data-open={isOpen || undefined}
      data-stitch={values.stitch}
      style={style}
    >
      <div className="wallet__stage">
        <div className="wallet__object">
          <div className="wallet__base">
            <p className="wallet__inside-label">
              <span>Pocket stock wallet</span>
              <span>5 stamps</span>
            </p>
            <div className="wallet__strip">
              {STAMP_SECTIONS.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  className="obj-stamp-button"
                  tabIndex={isOpen ? 0 : -1}
                  aria-label={`Open ${section.title}`}
                  onClick={() => setActiveId(section.id)}
                >
                  <span className="obj-label">{section.title}</span>
                  <PhotoStamp section={section} width={58} />
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="wallet__flap"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close the wallet" : "Open the wallet"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="wallet__face wallet__face--front">
              <span className="wallet__emboss">{person.name}</span>
              <span className="wallet__deboss">Stock wallet · No. 01</span>
            </span>
            <span className="wallet__face wallet__face--back">
              <span className="wallet__plate">
                <span className="wallet__plate-name">{person.name}</span>
                <span className="wallet__plate-role">{person.role}</span>
                <span className="wallet__plate-intro">{person.intro}</span>
              </span>
            </span>
          </button>
        </div>
        <p className="obj-hint">
          {isOpen ? "Pick a stamp, or click the flap to close" : "Click the wallet to open it"}
        </p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
