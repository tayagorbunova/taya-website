import type { Control, Exploration } from "../types.ts";

const card: Control = {
  kind: "choice",
  label: "Card",
  options: ["coral", "teal", "slate blue"],
  default: "coral",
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

export const sleeve: Exploration = {
  id: "sleeve",
  title: "Sleeve",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "still-life",
        name: "Still life",
        controls: {
          card,
          frost,
          tilt: {
            kind: "range",
            label: "Tilt",
            min: -15,
            max: 15,
            step: 1,
            unit: "°",
            default: -6,
          },
          lift: {
            kind: "range",
            label: "Stamps rise",
            min: 40,
            max: 160,
            step: 5,
            unit: "px",
            default: 115,
          },
        },
      },
      {
        id: "showroom",
        name: "Showroom",
        controls: {
          card,
          frost,
          swing: {
            kind: "range",
            label: "Cover opens",
            min: 0,
            max: 45,
            step: 1,
            unit: "°",
            default: 24,
          },
          peek: {
            kind: "range",
            label: "Stamps peek",
            min: 20,
            max: 150,
            step: 5,
            unit: "px",
            default: 110,
          },
        },
      },
      {
        id: "after-dark",
        name: "After dark",
        controls: {
          card,
          frost,
          pop: {
            kind: "range",
            label: "Pop height",
            min: 120,
            max: 260,
            step: 5,
            unit: "px",
            default: 200,
          },
          spread: { kind: "range", label: "Fan", min: 0, max: 24, step: 1, unit: "°", default: 10 },
          bounce: {
            kind: "choice",
            label: "Bounce",
            options: ["calm", "springy", "boing"],
            default: "springy",
          },
        },
      },
    ],
  },
};
