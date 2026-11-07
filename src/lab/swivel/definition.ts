import type { Control, Exploration } from "../types.ts";

const vellum: Control = {
  kind: "choice",
  label: "Vellum",
  options: ["red", "cobalt", "lemon", "mint"],
  default: "red",
};
const tint: Control = {
  kind: "range",
  label: "Tint",
  min: 40,
  max: 95,
  step: 1,
  unit: "%",
  default: 78,
};

export const swivel: Exploration = {
  id: "swivel",
  title: "Swivel",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "swatch-book",
        name: "Swatch book",
        controls: {
          vellum,
          tint,
          fan: { kind: "range", label: "Fan", min: 4, max: 20, step: 1, unit: "°", default: 11 },
          background: {
            kind: "choice",
            label: "Background",
            options: ["pale blue", "stone", "white"],
            default: "pale blue",
          },
        },
      },
      {
        id: "fan-deck",
        name: "Fan deck",
        controls: {
          vellum,
          tint,
          spread: {
            kind: "range",
            label: "Spread",
            min: 30,
            max: 170,
            step: 5,
            unit: "°",
            default: 110,
          },
        },
      },
      {
        id: "darkroom",
        name: "Darkroom",
        controls: {
          vellum,
          swing: {
            kind: "range",
            label: "Vellum swings",
            min: 20,
            max: 110,
            step: 1,
            unit: "°",
            default: 75,
          },
          fan: {
            kind: "range",
            label: "Cards fan",
            min: 0,
            max: 20,
            step: 1,
            unit: "°",
            default: 8,
          },
          glow: { kind: "range", label: "Glow", min: 0, max: 60, step: 1, unit: "px", default: 28 },
        },
      },
    ],
  },
};
