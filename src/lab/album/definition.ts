import type { Control, Exploration } from "../types.ts";

const theme: Control = {
  kind: "choice",
  label: "Theme",
  options: ["light", "dark"],
  default: "light",
};
const colours: Control = {
  kind: "choice",
  label: "Colours",
  options: ["pops", "all colour", "mono"],
  default: "pops",
};

export const album: Exploration = {
  id: "album",
  title: "Album variations",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "stockbook",
        name: "Stockbook",
        controls: {
          theme,
          colours,
          size: {
            kind: "range",
            label: "Stamp size",
            min: 96,
            max: 180,
            step: 4,
            unit: "px",
            default: 128,
          },
          tilt: {
            kind: "range",
            label: "Hover tilt",
            min: 0,
            max: 8,
            step: 1,
            unit: "°",
            default: 4,
          },
        },
      },
      {
        id: "covers",
        name: "Covers",
        controls: {
          theme,
          colours,
          tilt: { kind: "range", label: "Tilt", min: 0, max: 4, step: 0.5, unit: "°", default: 1 },
          postmark: { kind: "choice", label: "Postmarks", options: ["on", "off"], default: "on" },
        },
      },
      {
        id: "postcards",
        name: "Postcards",
        controls: {
          theme,
          colours,
          tilt: {
            kind: "range",
            label: "Tilt",
            min: 0,
            max: 4,
            step: 0.5,
            unit: "°",
            default: 1.5,
          },
          lines: { kind: "choice", label: "Ruled lines", options: ["on", "off"], default: "on" },
        },
      },
      {
        id: "printed",
        name: "Printed album",
        controls: {
          theme,
          colours,
          size: {
            kind: "range",
            label: "Stamp size",
            min: 80,
            max: 150,
            step: 2,
            unit: "px",
            default: 104,
          },
          empty: { kind: "choice", label: "Empty slots", options: ["on", "off"], default: "on" },
        },
      },
      {
        id: "sheet",
        name: "Sheet",
        controls: {
          theme,
          colours,
          size: {
            kind: "range",
            label: "Stamp size",
            min: 80,
            max: 150,
            step: 2,
            unit: "px",
            default: 112,
          },
          margins: { kind: "choice", label: "Margin print", options: ["on", "off"], default: "on" },
        },
      },
      {
        id: "catalogue",
        name: "Catalogue",
        controls: {
          theme,
          colours,
          columns: { kind: "choice", label: "Columns", options: ["two", "one"], default: "two" },
          size: {
            kind: "range",
            label: "Picture size",
            min: 36,
            max: 72,
            step: 2,
            unit: "px",
            default: 48,
          },
        },
      },
    ],
  },
};
