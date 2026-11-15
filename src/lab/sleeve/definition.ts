import type { Control, Controls, Exploration, Values } from "../types.ts";
import { PALETTE_NAMES } from "./palettes.ts";

const peek: Control = {
  kind: "range",
  label: "Stamps peek",
  min: 20,
  max: 150,
  step: 5,
  unit: "px",
  default: 110,
};

const palette: Control = {
  kind: "choice",
  label: "Palette",
  options: PALETTE_NAMES,
  default: "olive",
};
const background: Control = {
  kind: "choice",
  label: "Background",
  options: [
    "fog",
    "paper",
    "concrete",
    "pebble",
    "stone",
    "bisque",
    "linen",
    "oat",
    "sand",
    "latte",
    "sage",
    "ice",
    "mist",
    "blush",
    "charcoal",
  ],
  default: "bisque",
};

const frost: Control = {
  kind: "range",
  label: "Frost",
  min: 0,
  max: 16,
  step: 1,
  unit: "px",
  default: 6,
};

const swing: Control = {
  kind: "range",
  label: "Cover opens",
  min: 0,
  max: 45,
  step: 1,
  unit: "°",
  default: 24,
};

const noteColour: Control = {
  kind: "choice",
  label: "Sticky note",
  options: ["cream", "yellow", "pink"],
  default: "yellow",
};

const keepsake: Control = {
  kind: "choice",
  label: "Tucked item",
  options: ["museum ticket", "boarding pass", "business card"],
  default: "boarding pass",
};

// Settled with the owner, so they're fixed rather than shown as controls. To tune one again, give it a control and add it to a version
export const SETTLED: Values = {
  shadowLength: 10,
  shadowSoftness: 20,
  frost: 6,
  swing: 22,
  openBlur: 6,
  bandWrap: 1,
  bandTexture: 0.2,
  bandFont: "dm mono",
  bookmarkPeek: 8,
  bookmarkSlide: 50,
  flapWidth: 100,
  flapOpen: 14,
  noteTilt: -10,
  photoSize: 117,
  photoTilt: 4,
  keepsakeTilt: -3,
  sheetGap: 44,
  textSize: 4.6,
  typeface: "sans",
  margin: 22,
};

const position = (label: string, min: number, max: number, fallback: number): Control => ({
  kind: "range",
  label,
  min,
  max,
  step: 2,
  unit: "px",
  default: fallback,
});

const folderControls = {
  palette,
  background,
  noteColour,
  keepsake,
  noteTop: position("Note height", 0, 280, 110),
  noteLeft: position("Note across", -40, 160, 24),
  photoTop: position("Photo height", 0, 280, 36),
  photoLeft: position("Photo across", 20, 180, 90),
  keepsakeTop: position("Item height", 60, 320, 298),
  keepsakeLeft: position("Item across", 20, 160, 94),
  bandTop: position("Band height", 0, 290, 216),
} satisfies Controls;

export const sleeve: Exploration = {
  id: "sleeve",
  title: "Sleeve",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "bookmarks",
        name: "Bookmarks",
        controls: folderControls,
      },
      {
        id: "inside",
        name: "Inside",
        controls: folderControls,
      },
      {
        id: "first-draft",
        name: "First draft",
        controls: {
          card: {
            kind: "choice",
            label: "Card",
            options: ["coral", "teal", "slate blue"],
            default: "coral",
          },
          frost,
          swing,
          peek,
        },
      },
    ],
  },
};
