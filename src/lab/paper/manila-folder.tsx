import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import { PhotoStamp } from "../objects/shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../objects/shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../objects/shared/stamp-sections";
import { useFitScale } from "../objects/shared/use-fit-scale";
import "../objects/shared/objects.css";
import "./manila-folder.css";

const SCENE_WIDTH = 380;
const FRONT_WIDTH = 260;
const FRONT_HEIGHT = 280;
const NOTCH = 20;
const STAMP_WIDTH = 72;

const FRONT_PATH = [
  `M 0 ${FRONT_HEIGHT}`,
  "L 0 8 Q 0 0 8 0",
  `L ${FRONT_WIDTH / 2 - NOTCH} 0`,
  `A ${NOTCH} ${NOTCH} 0 0 0 ${FRONT_WIDTH / 2 + NOTCH} 0`,
  `L ${FRONT_WIDTH - 8} 0 Q ${FRONT_WIDTH} 0 ${FRONT_WIDTH} 8`,
  `L ${FRONT_WIDTH} ${FRONT_HEIGHT} Z`,
].join(" ");

const SLOTS = [
  { x: 64, y: 140, r: -8 },
  { x: 108, y: 132, r: -4 },
  { x: 152, y: 138, r: 1 },
  { x: 196, y: 130, r: 4 },
  { x: 240, y: 137, r: 8 },
];

const TAB_POSITIONS: Record<string, number> = { left: 16, centre: 80, right: 144 };

type ManilaFolderProps = {
  colour: string;
  text: string;
  tab: string;
  grain: number;
  open: number;
  lift: number;
  isTied: boolean;
};

export function ManilaFolder({ colour, text, tab, grain, open, lift, isTied }: ManilaFolderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const { ref, scale } = useFitScale(SCENE_WIDTH, 1.2);
  const style = {
    "--mf-colour": colour,
    "--mf-text": text,
    "--mf-scale": scale,
    "--mf-grain": grain / 100,
    "--mf-open": open,
    "--mf-lift": lift,
    "--mf-tab-x": `${TAB_POSITIONS[tab] ?? TAB_POSITIONS.left}px`,
  } as CSSProperties;

  return (
    <div className="obj manila" data-tied={isTied || undefined} style={style}>
      <div className="manila__stage" ref={ref}>
        <div className="manila__frame">
          <div className="manila__scene" data-open={isOpen || undefined}>
            <div className="manila__shadow" aria-hidden="true" />
            <div className="manila__back" aria-hidden="true">
              <span className="manila__tab">
                <span className="manila__tab-label">{person.name} — CV</span>
              </span>
            </div>
            <div className="manila__sheet" aria-hidden="true" />

            {STAMP_SECTIONS.map((section, index) => {
              const slot = SLOTS[index] ?? { x: 0, y: 0, r: 0 };

              return (
                <div
                  key={section.id}
                  className="manila__stamp"
                  style={{ left: slot.x, top: slot.y, "--r": `${slot.r}deg` } as CSSProperties}
                >
                  <button
                    type="button"
                    className="obj-stamp-button"
                    aria-label={`Open ${section.title}`}
                    onClick={() => setActiveId(section.id)}
                  >
                    <span className="obj-label">{section.title}</span>
                    <PhotoStamp section={section} width={STAMP_WIDTH} />
                  </button>
                </div>
              );
            })}

            <div
              className="manila__front"
              style={{ clipPath: `path("${FRONT_PATH}")` }}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="manila__label">
                <span className="manila__label-name">{person.name}</span>
                <span className="manila__label-role">{person.role}</span>
              </span>
              <span className="manila__meta">No. 01 · 2019–2026 · 5 enclosed</span>
              <span className="manila__crease" aria-hidden="true" />
            </div>

            {isTied && (
              <>
                <span className="manila__twine manila__twine--across" aria-hidden="true" />
                <span className="manila__twine manila__twine--down" aria-hidden="true" />
              </>
            )}
          </div>
        </div>
        <p className="obj-hint">Hover or tap the folder to open it, then pull a stamp out</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
