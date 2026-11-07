import type { Exploration } from "../types.ts";

export const direction: Exploration = {
  id: "direction",
  title: "Site direction",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "quiet",
        name: "Quiet",
        controls: {
          accent: { kind: "colour", label: "Accent", default: "#ff5a1f" },
          width: {
            kind: "range",
            label: "Width",
            min: 28,
            max: 48,
            step: 1,
            unit: "rem",
            default: 36,
          },
          space: {
            kind: "range",
            label: "Space",
            min: 0.6,
            max: 1.6,
            step: 0.1,
            unit: "×",
            default: 1,
          },
          align: { kind: "choice", label: "Align", options: ["centre", "left"], default: "centre" },
        },
      },
      {
        id: "paperwork",
        name: "Paperwork",
        controls: {
          ink: { kind: "colour", label: "Ink", default: "#d4372c" },
          paper: {
            kind: "choice",
            label: "Paper",
            options: ["white", "cream", "grey"],
            default: "white",
          },
          tilt: { kind: "range", label: "Tilt", min: 0, max: 6, step: 0.5, unit: "°", default: 2 },
        },
      },
      {
        id: "album",
        name: "Album",
        controls: {
          page: { kind: "colour", label: "Page", default: "#141414" },
          palette: {
            kind: "choice",
            label: "Stamps",
            options: ["muted", "bright", "mono"],
            default: "muted",
          },
          size: {
            kind: "range",
            label: "Stamp size",
            min: 96,
            max: 180,
            step: 4,
            unit: "px",
            default: 136,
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
        id: "poster",
        name: "Poster",
        controls: {
          palette: {
            kind: "choice",
            label: "Colours",
            options: ["primary", "muted", "mono"],
            default: "primary",
          },
          name: {
            kind: "range",
            label: "Name size",
            min: 10,
            max: 30,
            step: 1,
            unit: "vw",
            default: 24,
          },
          weight: {
            kind: "range",
            label: "Weight",
            min: 400,
            max: 900,
            step: 100,
            unit: "",
            default: 800,
          },
          grid: { kind: "choice", label: "Grid lines", options: ["on", "off"], default: "on" },
        },
      },
      {
        id: "desk",
        name: "Desk",
        controls: {
          desk: { kind: "colour", label: "Desk", default: "#e4e3df" },
          accent: { kind: "colour", label: "Ink", default: "#2f5fe0" },
          scatter: {
            kind: "range",
            label: "Scatter",
            min: 0,
            max: 12,
            step: 1,
            unit: "°",
            default: 5,
          },
          scale: {
            kind: "range",
            label: "Scale",
            min: 0.7,
            max: 1.2,
            step: 0.05,
            unit: "×",
            default: 1,
          },
        },
      },
    ],
  },
};
