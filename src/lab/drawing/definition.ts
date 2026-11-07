import type { Control, Exploration } from "../types.ts";

const detail: Control = {
  kind: "choice",
  label: "Detail",
  options: ["labelled", "outline"],
  default: "labelled",
};

export const drawing: Exploration = {
  id: "drawing",
  title: "Workstation drawing",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "sheet",
        name: "Drawing sheet",
        controls: {
          line: {
            kind: "choice",
            label: "Line",
            options: ["slate", "graphite", "teal"],
            default: "slate",
          },
          detail,
          grid: { kind: "choice", label: "Grid", options: ["off", "on"], default: "off" },
        },
      },
      {
        id: "cyanotype",
        name: "Cyanotype",
        controls: {
          tone: {
            kind: "choice",
            label: "Tone",
            options: ["slate", "prussian", "night"],
            default: "slate",
          },
          detail,
          grid: { kind: "choice", label: "Grid", options: ["off", "on"], default: "on" },
        },
      },
      {
        id: "axonometric",
        name: "Axonometric",
        controls: {
          line: {
            kind: "choice",
            label: "Line",
            options: ["slate", "graphite", "teal"],
            default: "slate",
          },
          detail,
          spread: {
            kind: "range",
            label: "Spread",
            min: 40,
            max: 200,
            step: 10,
            unit: "px",
            default: 120,
          },
        },
      },
    ],
  },
};
