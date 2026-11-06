import type { Exploration } from "../types.ts";

export const objects: Exploration = {
  id: "objects",
  title: "Object variations",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "book",
        name: "Stamp book",
        controls: {
          cover: { kind: "choice", label: "Cover", options: ["yellow", "red", "blue", "ink"], default: "yellow" },
          blur: { kind: "range", label: "Frost", min: 0, max: 24, step: 1, unit: "px", default: 10 },
          size: { kind: "range", label: "Stamp size", min: 90, max: 150, step: 2, unit: "px", default: 118 },
          speed: { kind: "range", label: "Speed", min: 300, max: 1400, step: 50, unit: "ms", default: 750 },
        },
      },
      {
        id: "folder",
        name: "Folder",
        controls: {
          folder: { kind: "choice", label: "Folder", options: ["ink", "green", "blue", "red"], default: "ink" },
          size: { kind: "range", label: "Stamp size", min: 90, max: 150, step: 2, unit: "px", default: 116 },
          lift: { kind: "range", label: "Lift", min: 20, max: 80, step: 5, unit: "%", default: 45 },
          speed: { kind: "range", label: "Speed", min: 300, max: 1400, step: 50, unit: "ms", default: 800 },
        },
      },
      {
        id: "stickers",
        name: "Sticker row",
        controls: {
          theme: { kind: "choice", label: "Theme", options: ["light", "dark"], default: "light" },
          size: { kind: "range", label: "Stamp size", min: 100, max: 190, step: 2, unit: "px", default: 150 },
          overlap: { kind: "range", label: "Overlap", min: 0, max: 40, step: 2, unit: "px", default: 18 },
          tilt: { kind: "range", label: "Tilt", min: 0, max: 12, step: 1, unit: "°", default: 6 },
        },
      },
      {
        id: "archive",
        name: "Archive sheet",
        controls: {
          guides: { kind: "choice", label: "Guides", options: ["on", "off"], default: "on" },
          pops: { kind: "choice", label: "Pops", options: ["yellow + blue", "red", "none"], default: "yellow + blue" },
          halftone: { kind: "range", label: "Halftone", min: 0, max: 60, step: 5, unit: "%", default: 25 },
          loupe: { kind: "choice", label: "Loupe", options: ["off", "on"], default: "off" },
        },
      },
      {
        id: "pack",
        name: "Presentation pack",
        controls: {
          card: { kind: "choice", label: "Strip card", options: ["ink", "white"], default: "ink" },
          gloss: { kind: "range", label: "Sleeve gloss", min: 0, max: 60, step: 5, unit: "%", default: 30 },
          loupe: { kind: "choice", label: "Loupe", options: ["on", "off"], default: "on" },
          speed: { kind: "range", label: "Speed", min: 300, max: 1400, step: 50, unit: "ms", default: 700 },
        },
      },
      {
        id: "cards",
        name: "Stock cards",
        controls: {
          card: { kind: "choice", label: "Cards", options: ["ink", "white"], default: "ink" },
          offset: { kind: "range", label: "Stack offset", min: 2, max: 20, step: 1, unit: "px", default: 8 },
          tilt: { kind: "range", label: "Tilt", min: 0, max: 6, step: 0.5, unit: "°", default: 1.5 },
          loupe: { kind: "choice", label: "Loupe", options: ["off", "on"], default: "off" },
        },
      },
      {
        id: "glassine",
        name: "Glassine stack",
        controls: {
          frost: { kind: "range", label: "Frost", min: 0, max: 10, step: 0.5, unit: "px", default: 3 },
          handwriting: { kind: "choice", label: "Labels", options: ["handwritten", "typed"], default: "handwritten" },
          scatter: { kind: "range", label: "Scatter", min: 0, max: 14, step: 1, unit: "°", default: 6 },
        },
      },
      {
        id: "souvenir",
        name: "Souvenir sheet",
        controls: {
          sheet: { kind: "choice", label: "Sheet", options: ["white", "ink", "yellow"], default: "white" },
          name: { kind: "range", label: "Name size", min: 6, max: 16, step: 0.5, unit: "rem", default: 11 },
          loupe: { kind: "choice", label: "Loupe", options: ["off", "on"], default: "off" },
        },
      },
      {
        id: "wallet",
        name: "Pocket wallet",
        controls: {
          wallet: { kind: "choice", label: "Wallet", options: ["ink", "red", "blue", "green"], default: "red" },
          stitch: { kind: "choice", label: "Stitching", options: ["on", "off"], default: "on" },
          speed: { kind: "range", label: "Speed", min: 300, max: 1400, step: 50, unit: "ms", default: 750 },
        },
      },
      {
        id: "tin",
        name: "Biscuit tin",
        controls: {
          tin: { kind: "choice", label: "Tin", options: ["blue", "red", "ink"], default: "blue" },
          label: { kind: "choice", label: "Lid", options: ["Assorted biscuits", "Stamps"], default: "Assorted biscuits" },
          scatter: { kind: "range", label: "Scatter", min: 0, max: 30, step: 1, unit: "°", default: 14 },
        },
      },
      {
        id: "accordion",
        name: "Accordion book",
        controls: {
          cover: { kind: "choice", label: "Cover", options: ["ink", "indigo", "red"], default: "ink" },
          seal: { kind: "choice", label: "Seal", options: ["red", "blue"], default: "red" },
          fold: { kind: "range", label: "Fold depth", min: 0, max: 30, step: 1, unit: "°", default: 12 },
        },
      },
      {
        id: "rally",
        name: "Stamp rally",
        controls: {
          ink: { kind: "choice", label: "Ink", options: ["red", "blue", "ink"], default: "red" },
          card: { kind: "choice", label: "Card", options: ["white", "yellow"], default: "white" },
        },
      },
    ],
  },
};
