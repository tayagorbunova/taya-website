import type { CSSProperties } from "react";
import { STAMPS, ShapeMark, Stamp, type Shape } from "../shared/stamp";
import { useHoverOpen } from "../shared/use-hover-open";
import { useSceneScale } from "../shared/use-scene-scale";
import type { Values } from "../types";
import { Bookmarks } from "./bookmarks";
import { Cv } from "./cv";
import { Keepsake } from "./keepsake";
import { Memo } from "./memo";
import { PALETTES } from "./palettes";
import { Photo } from "./photo";
import "./sleeve.css";

const SCENE_WIDTH = 440;
const SCENE_HEIGHT = 540;

// First draft's card
const CARD_COLOURS: Record<string, string> = {
  coral: "#ff5a2c",
  teal: "#00917b",
  "slate blue": "#3c5db5",
};

const SHEET_SHAPES: Shape[] = ["circle", "triangle", "square", "triangle", "circle", "square"];

function ShapeSheet() {
  const size = 18;
  const gap = 20;

  return (
    <svg className="sleeve__shapes" viewBox="0 0 228 256" aria-hidden="true">
      {Array.from({ length: 7 * 6 }, (_, index) => {
        const column = index % 6;
        const row = Math.floor(index / 6);
        const shape = SHEET_SHAPES[(index + row) % SHEET_SHAPES.length]!;

        return (
          <svg
            key={index}
            x={8 + column * (size + gap)}
            y={8 + row * (size + 18)}
            width={size}
            height={size}
          >
            <ShapeMark shape={shape} size={size} filled={index % 11 === 3} />
          </svg>
        );
      })}
    </svg>
  );
}

// The whole page behind the folder; First draft keeps the stylesheet's own
const BACKGROUNDS: Record<string, string> = {
  fog: "#eceef0",
  paper: "#e9e8e5",
  concrete: "#d6d9dc",
  pebble: "#dcd9d4",
  stone: "#cdcac4",
  bisque: "#fbf8f2",
  linen: "#efe8da",
  oat: "#e9e1d1",
  sand: "#e1d6c2",
  latte: "#d6c7ae",
  sage: "#dfe3d5",
  ice: "#eaf1f8",
  mist: "#dde4ea",
  blush: "#f1e1dd",
  charcoal: "#2a292d",
};

const STICKY_NOTES: Record<string, string> = {
  cream: "#f6efe0",
  yellow: "#ffe45c",
  pink: "#f8cfd2",
};

const BAND_FONTS: Record<string, string> = {
  "dm mono": '"DM Mono", ui-monospace, monospace',
  "ibm plex mono": '"IBM Plex Mono", ui-monospace, monospace',
};

const TYPEFACES: Record<string, string> = {
  sans: "system-ui, sans-serif",
  mono: '"IBM Plex Mono", ui-monospace, monospace',
  serif: 'ui-serif, Georgia, "Times New Roman", serif',
};

type SleeveProps = {
  cover: "on" | "off";
  contents: "envelope" | "card";
  values: Values;
};

export function Sleeve({ cover, contents, values }: SleeveProps) {
  const { isOpen, handlers } = useHoverOpen();
  const scale = useSceneScale(SCENE_WIDTH, SCENE_HEIGHT);
  const palette = PALETTES[String(values.palette) as keyof typeof PALETTES] ?? PALETTES.olive;
  const style = {
    "--sl-scale": scale,
    "--sl-shadow-length": `${Number(values.shadowLength ?? 10)}px`,
    "--sl-shadow-softness": `${Number(values.shadowSoftness ?? 20)}px`,
    "--sl-frost": `${Number(values.frost ?? 6)}px`,
    "--sl-swing": `${Number(values.swing ?? 0)}deg`,
    "--sl-open-blur": `${Number(values.openBlur ?? 0)}px`,
    "--sl-band-top": `${Number(values.bandTop ?? 222)}px`,
    "--sl-band-wrap": Number(values.bandWrap ?? 7),
    "--sl-band-texture": Number(values.bandTexture ?? 0),
    "--sl-band-font": BAND_FONTS[String(values.bandFont)] ?? BAND_FONTS["ibm plex mono"],
    "--bm-peek": `${Number(values.bookmarkPeek ?? 8)}px`,
    "--bm-slide": `${Number(values.bookmarkSlide ?? 50)}px`,
    "--sl-peek": `${Number(values.peek ?? 0)}px`,
    "--sl-envelope": palette.envelope,
    "--sl-card": CARD_COLOURS[String(values.card)] ?? CARD_COLOURS.coral,
    "--sl-flap-width": `${Number(values.flapWidth ?? 100)}px`,
    "--sl-flap-open": Number(values.flapOpen ?? 14),
    "--sl-note-tilt": `${Number(values.noteTilt ?? -10)}deg`,
    "--sl-bg": BACKGROUNDS[String(values.background)],
    "--sl-note": STICKY_NOTES[String(values.noteColour)] ?? STICKY_NOTES.yellow,
    "--sl-note-top": `${Number(values.noteTop ?? 110)}px`,
    "--sl-note-left": `${Number(values.noteLeft ?? 24)}px`,
    "--sl-photo-size": `${Number(values.photoSize ?? 117)}px`,
    "--sl-photo-top": `${Number(values.photoTop ?? 36)}px`,
    "--sl-photo-left": `${Number(values.photoLeft ?? 90)}px`,
    "--sl-photo-tilt": `${Number(values.photoTilt ?? 4)}deg`,
    "--sl-keepsake-top": `${Number(values.keepsakeTop ?? 298)}px`,
    "--sl-keepsake-left": `${Number(values.keepsakeLeft ?? 94)}px`,
    "--sl-keepsake-tilt": `${Number(values.keepsakeTilt ?? -3)}deg`,
    "--sl-sheet-gap": `${Number(values.sheetGap ?? 44)}px`,
    "--sl-cv-size": `${Number(values.textSize ?? 4.6)}px`,
    "--sl-cv-margin": `${Number(values.margin ?? 22)}px`,
    "--sl-cv-font": TYPEFACES[String(values.typeface)] ?? TYPEFACES.sans,
  } as CSSProperties;
  return (
    <main className="sleeve-page" style={style}>
      <div className="sleeve-page__frame">
        <div className="sleeve-page__scene">
          <div
            className="sleeve"
            data-contents={contents}
            data-open={isOpen || undefined}
            {...handlers}
          >
            {contents === "envelope" ? (
              <>
                <div className="sleeve__shadow sleeve__shadow--far" aria-hidden="true">
                  <div className="sleeve__shadow-shape" />
                </div>
                <div className="sleeve__shadow sleeve__shadow--near" aria-hidden="true">
                  <div className="sleeve__shadow-shape" />
                </div>
              </>
            ) : (
              <div className="sleeve__floor-shadow" aria-hidden="true" />
            )}
            <div className="sleeve__back" aria-hidden="true" />
            {contents === "envelope" ? (
              <>
                <div className="sleeve__envelope" aria-hidden="true" />
                <Bookmarks colours={palette.bookmarks} layer="under the page" />
                <div className="sleeve__sheet" aria-hidden="true">
                  <Cv />
                </div>
                <Bookmarks colours={palette.bookmarks} layer="first page" />
                <Photo />
                <Keepsake kind={String(values.keepsake)} />
              </>
            ) : (
              <>
                <div className="sleeve__shape-sheet" aria-hidden="true">
                  <ShapeSheet />
                </div>
                <nav className="sleeve__stamps" aria-label="Sections">
                  {STAMPS.map((stamp, index) => (
                    <a
                      key={stamp.id}
                      href={`#${stamp.id}`}
                      className="sleeve__stamp"
                      style={{ "--n": index } as CSSProperties}
                      onClick={(event) => event.preventDefault()}
                    >
                      <Stamp
                        label={stamp.label}
                        shape={stamp.shape}
                        colour={stamp.colour}
                        number={index + 1}
                      />
                    </a>
                  ))}
                </nav>
              </>
            )}

            {contents === "envelope" ? (
              <div className="sleeve__flap" aria-hidden="true">
                <div className="sleeve__flap-paper" />
                <Memo />
              </div>
            ) : (
              <div className="sleeve__card" aria-hidden="true" />
            )}

            {cover === "on" && (
              <div className="sleeve__cover">
                <div className="sleeve__front" aria-hidden="true" />
                <div className="sleeve__depth" aria-hidden="true" />
                <div className="sleeve__band">
                  <h1 className="sleeve__name">Taya Gorbunova</h1>
                  <p className="sleeve__role">Product Engineer</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
