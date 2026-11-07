import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSceneScale } from "../shared/use-scene-scale";
import { Sleeve } from "../sleeve/sleeve";
import type { TabId } from "../workstation/shared/data";
import { findPart } from "../workstation/shared/parts";
import { INTRO, noteFor, type NoteId } from "./notes";
import { PAPER, Paper } from "./paper";
import "../drawing/drawing.css";
import "./inside.css";

type Stage = "folder" | "inside" | "sheet";

// The folder exactly as on the title page (Showroom)
const FOLDER_VALUES = { card: "coral", frost: 6, swing: 24, peek: 110 };

const TEXT_W = 340;
const GAP = 64;
const SHEET_SCENE = { width: PAPER.width + GAP + TEXT_W, height: PAPER.height + 56 };
const INSIDE_SCENE = { width: 1100, height: 620 };
const THUMB = 0.34;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Scaled({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  const scale = useSceneScale(width, height);

  return (
    <div className="in-fit" style={{ width: width * scale, height: height * scale }}>
      <div className="in-fit__inner" style={{ width, height, scale: String(scale) }}>
        {children}
      </div>
    </div>
  );
}

function Text({ active }: { active: NoteId | null }) {
  if (!active) {
    return (
      <div className="in-text" key="intro">
        <h2>{INTRO.title}</h2>
        <p className="in-text__where">{INTRO.where}</p>
        {INTRO.body.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p className="in-text__hint">{INTRO.hint}</p>
      </div>
    );
  }

  const note = noteFor(active);

  return (
    <div className="in-text" key={active}>
      <h2>{note.title}</h2>
      <p className="in-text__lead">{note.lead}</p>
      {note.body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p className="in-text__tags">{note.tags.join(", ")}</p>
    </div>
  );
}

type InsideProps = {
  start: Stage;
  sketch: string;
  colour: string;
  detail: string;
  speed: number;
};

export function Inside({ start, sketch, colour, detail, speed }: InsideProps) {
  const labelled = detail === "labelled";
  const [stage, setStage] = useState<Stage>(start);
  const [leaving, setLeaving] = useState(false);
  const [hovered, setHovered] = useState<NoteId | null>(null);
  const [pinned, setPinned] = useState<NoteId | null>(null);
  const [chosenTab, setChosenTab] = useState<TabId>("accounts");
  const thumbRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const fromRect = useRef<DOMRect | null>(null);
  const active = hovered ?? pinned;
  const activeTab =
    active && active !== "layers" && active !== "monorepo" ? findPart(active).tab : undefined;
  const tab = activeTab ?? chosenTab;

  function go(next: Stage) {
    if (reducedMotion()) {
      setStage(next);
      return;
    }

    if (next === "sheet" && thumbRef.current) {
      fromRect.current = thumbRef.current.getBoundingClientRect();
      setStage(next);
      return;
    }

    setLeaving(true);
    window.setTimeout(() => {
      setLeaving(false);
      setStage(next);
    }, speed * 0.55);
  }

  function pick(note: NoteId) {
    setPinned((current) => (current === note ? null : note));
    const next = note !== "layers" && note !== "monorepo" ? findPart(note).tab : undefined;

    if (next) {
      setChosenTab(next);
    }
  }

  // The paper grows out of its place in the folder into the full sheet
  useLayoutEffect(() => {
    const from = fromRect.current;
    const sheet = sheetRef.current;

    if (stage !== "sheet" || !from || !sheet) {
      return;
    }

    fromRect.current = null;
    const to = sheet.getBoundingClientRect();
    const scale = from.width / to.width;

    sheet.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale}) rotate(-2deg)`,
        },
        { transform: "none" },
      ],
      { duration: speed, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [stage, speed]);

  return (
    <div
      className="in-page"
      data-sketch={sketch}
      data-colour={colour}
      data-detail={detail}
      data-stage={stage}
      data-leaving={leaving || undefined}
      style={{ "--in-speed": `${speed}ms` } as CSSProperties}
    >
      {stage === "folder" && (
        <div
          className="in-folder"
          onClickCapture={(event) => {
            if ((event.target as Element).closest('a[href="#projects"]')) {
              go("inside");
            }
          }}
        >
          <Sleeve motion="swing" values={FOLDER_VALUES} />
          <p className="in-folder__hint">Open Projects</p>
        </div>
      )}

      {stage === "inside" && (
        <div className="in-inside">
          <Scaled width={INSIDE_SCENE.width} height={INSIDE_SCENE.height}>
            <div className="in-inside__scene">
              <button type="button" className="in-back" onClick={() => go("folder")}>
                ← Folder
              </button>
              <p className="in-inside__label">Projects</p>

              <div className="in-stack">
                <div
                  className="in-thumb in-thumb--blank"
                  style={{ "--k": 0, "--r": "-7deg", "--x": "-300px" } as CSSProperties}
                >
                  <span className="in-thumb__lines" />
                  <span className="in-thumb__caption">More soon</span>
                </div>

                <button
                  type="button"
                  className="in-thumb in-thumb--main"
                  style={{ "--k": 1, "--r": "-1.5deg", "--x": "0px" } as CSSProperties}
                  onClick={() => go("sheet")}
                >
                  <div ref={thumbRef} className="in-thumb__paper">
                    <div
                      style={{
                        scale: String(THUMB),
                        transformOrigin: "0 0",
                        width: PAPER.width,
                        height: PAPER.height,
                      }}
                    >
                      <Paper tab="accounts" labelled={labelled} active={null} />
                    </div>
                  </div>
                  <span className="in-thumb__caption">Workstation, 2022 to 2026</span>
                </button>

                <div
                  className="in-thumb in-thumb--blank"
                  style={{ "--k": 2, "--r": "6deg", "--x": "300px" } as CSSProperties}
                >
                  <span className="in-thumb__lines" />
                  <span className="in-thumb__caption">More soon</span>
                </div>
              </div>
            </div>
          </Scaled>
        </div>
      )}

      {stage === "sheet" && (
        <div className="in-sheet">
          <Scaled width={SHEET_SCENE.width} height={SHEET_SCENE.height}>
            <div className="in-sheet__scene">
              <button type="button" className="in-back" onClick={() => go("inside")}>
                ← Projects
              </button>
              <div ref={sheetRef} className="in-sheet__paper">
                <Paper
                  tab={tab}
                  labelled={labelled}
                  active={active}
                  onHover={setHovered}
                  onPick={pick}
                />
              </div>
              <aside className="in-sheet__text" style={{ width: TEXT_W }} aria-live="polite">
                <Text active={active} />
              </aside>
            </div>
          </Scaled>
        </div>
      )}
    </div>
  );
}
