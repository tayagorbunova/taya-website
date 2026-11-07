import { useState, type CSSProperties } from "react";
import { person } from "@/lab/shared/resume";
import { PhotoStamp } from "../objects/shared/photo-stamp";
import { ObjectsFooter, SectionPanel } from "../objects/shared/section-panel";
import {
  STAMP_SECTIONS,
  type SectionId,
  type StampSection,
} from "../objects/shared/stamp-sections";
import { useFitScale } from "../objects/shared/use-fit-scale";
import "../objects/shared/objects.css";
import "./portrait-folder.css";

export type PortraitVariant = "top" | "side" | "elastic";

type Slot = { x: number; y: number; r: number };

const SCENE_WIDTH = 460;

const STAMP_WIDTHS: Record<PortraitVariant, number> = { top: 80, side: 76, elastic: 78 };

const SLOTS: Record<PortraitVariant, Slot[]> = {
  top: [
    { x: 85, y: 114, r: -8 },
    { x: 135, y: 108, r: -4 },
    { x: 185, y: 112, r: 0 },
    { x: 235, y: 106, r: 4 },
    { x: 285, y: 113, r: 8 },
  ],
  side: [
    { x: 310, y: 84, r: -3 },
    { x: 314, y: 156, r: 2 },
    { x: 308, y: 228, r: -2 },
    { x: 313, y: 300, r: 3 },
    { x: 309, y: 372, r: -1 },
  ],
  elastic: [
    { x: 12, y: 170, r: -7 },
    { x: 64, y: 162, r: 3 },
    { x: 114, y: 174, r: -3 },
    { x: 164, y: 164, r: 6 },
    { x: 212, y: 172, r: -4 },
  ],
};

const HINTS: Record<PortraitVariant, string> = {
  top: "Hover or tap the folder to open it, then pull a stamp out",
  side: "Hover or tap the folder to open it, then slide a stamp out",
  elastic: "Hover or tap the folder, then slip a stamp out from under the band",
};

type PortraitFolderProps = {
  variant: PortraitVariant;
  colour: string;
  text: string;
  open: number;
  lift: number;
  frost: number;
  material?: "frosted" | "paper";
  grain?: number;
};

type StampSlotProps = {
  section: StampSection;
  slot: Slot;
  width: number;
  onOpen: (id: SectionId) => void;
};

function kicker(variant: PortraitVariant, material: PortraitFolderProps["material"]) {
  if (variant === "side") {
    return "Personnel file";
  }

  if (material === "paper" && variant === "elastic") {
    return "Handle with care";
  }

  return "Collected";
}

function StampSlot({ section, slot, width, onOpen }: StampSlotProps) {
  return (
    <div
      className="portrait__stamp"
      style={{ left: slot.x, top: slot.y, "--r": `${slot.r}deg` } as CSSProperties}
    >
      <button
        type="button"
        className="obj-stamp-button"
        aria-label={`Open ${section.title}`}
        onClick={(event) => {
          event.stopPropagation();
          onOpen(section.id);
        }}
      >
        <span className="obj-label">{section.title}</span>
        <PhotoStamp section={section} width={width} />
      </button>
    </div>
  );
}

export function PortraitFolder({
  variant,
  colour,
  text,
  open,
  lift,
  frost,
  material = "frosted",
  grain = 0,
}: PortraitFolderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const { ref, scale } = useFitScale(SCENE_WIDTH, 1.25);
  const slots = SLOTS[variant];
  const width = STAMP_WIDTHS[variant];
  const style = {
    "--pf-colour": colour,
    "--pf-text": text,
    "--pf-scale": scale,
    "--pf-open": open,
    "--pf-lift": lift,
    "--pf-frost": `${frost}px`,
    "--pf-grain": grain / 100,
  } as CSSProperties;

  const stamps = STAMP_SECTIONS.map((section, index) => (
    <StampSlot
      key={section.id}
      section={section}
      slot={slots[index] ?? { x: 0, y: 0, r: 0 }}
      width={width}
      onOpen={setActiveId}
    />
  ));

  return (
    <div className="obj portrait" data-variant={variant} data-material={material} style={style}>
      <div className="portrait__stage" ref={ref}>
        <div className="portrait__frame">
          <div className="portrait__scene" data-open={isOpen || undefined}>
            <div className="portrait__shadow" aria-hidden="true" />
            <div className="portrait__back" aria-hidden="true">
              <span className="portrait__spine" />
            </div>
            {variant === "top" && (
              <div className="portrait__tab" aria-hidden="true">
                {person.name}
              </div>
            )}
            <div className="portrait__sheet" aria-hidden="true">
              <span>{person.name} — CV</span>
              <span>2019–2026</span>
            </div>

            {variant !== "elastic" && stamps}

            <div className="portrait__front" onClick={() => setIsOpen(!isOpen)}>
              <div className="portrait__print">
                <span className="portrait__kicker">{kicker(variant, material)}</span>
                <span className="portrait__name">{person.name}</span>
                <span className="portrait__role">{person.role}</span>
              </div>
              <span className="portrait__meta">2019–2026 · Five stamps</span>
              {variant === "elastic" && (
                <>
                  {stamps}
                  <span className="portrait__band" aria-hidden="true" />
                  {material === "paper" && <span className="portrait__twine" aria-hidden="true" />}
                </>
              )}
            </div>
          </div>
        </div>
        <p className="obj-hint">{HINTS[variant]}</p>
      </div>

      <ObjectsFooter />
      <SectionPanel id={activeId} onClose={() => setActiveId(null)} />
    </div>
  );
}
