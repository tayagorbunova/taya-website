import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import { PhotoStamp } from "../objects/shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../objects/shared/section-panel";
import { STAMP_SECTIONS, type SectionId } from "../objects/shared/stamp-sections";
import { useFitScale } from "../objects/shared/use-fit-scale";
import {
  BACK_HEIGHT,
  BACK_PATH,
  BACK_TOP,
  FOLD_Y,
  FOLDER_LEFT,
  FOLDER_WIDTH,
  FRONT_HEIGHT,
  FRONT_PATH,
  FRONT_TOP,
  SCENE_WIDTH,
  SHEET_TOP,
} from "./geometry";
import "../objects/shared/objects.css";
import "./tab-folder.css";

const STAMP_WIDTH = 124;
const STAMP_HEIGHT = Math.round(STAMP_WIDTH * 1.25);

const SLOTS = [
  { x: 122, r: -3, dy: 0, spread: -14 },
  { x: 196, r: 3, dy: 6, spread: -7 },
  { x: 270, r: -2, dy: -3, spread: 0 },
  { x: 344, r: 3, dy: 4, spread: 7 },
  { x: 418, r: -3, dy: 1, spread: 14 },
];

type TabFolderProps = {
  colour: string;
  text: string;
  open: number;
  peek: number;
  lift: number;
  frost: number;
  stamps: string;
};

export function TabFolder({ colour, text, open, peek, lift, frost, stamps }: TabFolderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const { ref, scale } = useFitScale(SCENE_WIDTH, 1.3);
  const style = {
    "--folder-colour": colour,
    "--folder-text": text,
    "--folder-scale": scale,
    "--folder-open": open,
    "--folder-lift": lift,
    "--folder-frost": `${frost}px`,
  } as CSSProperties;

  return (
    <div className="obj folder3d" data-stamps={stamps} style={style}>
      <div className="folder3d__stage" ref={ref}>
        <div className="folder3d__frame">
          <div className="folder3d__scene" data-open={isOpen || undefined}>
            <div className="folder3d__ground" aria-hidden="true" />

            <div
              className="folder3d__back"
              aria-hidden="true"
              style={{
                left: FOLDER_LEFT,
                top: BACK_TOP,
                width: FOLDER_WIDTH,
                height: BACK_HEIGHT,
                clipPath: `path("${BACK_PATH}")`,
              }}
            >
              <span className="folder3d__tab-text">{person.name} · Collected</span>
              <span className="folder3d__inside" />
            </div>

            <div
              className="folder3d__sheet"
              aria-hidden="true"
              style={{
                left: FOLDER_LEFT + 18,
                top: SHEET_TOP,
                width: FOLDER_WIDTH - 36,
                height: FOLD_Y - SHEET_TOP - 8,
              }}
            >
              <span>{person.name} — CV</span>
              <span>2019–2026</span>
            </div>

            {STAMP_SECTIONS.map((section, index) => {
              const slot = SLOTS[index] ?? { x: 0, r: 0, dy: 0, spread: 0 };
              const top = FOLD_Y - 4 - peek - STAMP_HEIGHT + slot.dy;

              return (
                <div
                  key={section.id}
                  className="folder3d__stamp"
                  style={
                    {
                      left: slot.x - STAMP_WIDTH / 2,
                      top,
                      transformOrigin: `50% ${FOLD_Y - top}px`,
                      "--r": `${slot.r}deg`,
                      "--spread": `${slot.spread}px`,
                    } as CSSProperties
                  }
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
              className="folder3d__front"
              aria-hidden="true"
              style={{
                left: FOLDER_LEFT,
                top: FRONT_TOP,
                width: FOLDER_WIDTH,
                height: FRONT_HEIGHT,
                clipPath: `path("${FRONT_PATH}")`,
              }}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="folder3d__print">
                <span className="folder3d__name">{person.name}</span>
                <span className="folder3d__role">{person.role} · Collected 2019–2026</span>
              </span>
            </div>
          </div>
        </div>
        <p className="obj-hint">Hover or tap the folder to open it, then pick a stamp</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
