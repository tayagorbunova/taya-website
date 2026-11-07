import type { Exploration } from "../types.ts";

export const folder: Exploration = {
  id: "folder",
  title: "Tab folder",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "frosted",
        name: "Frosted sky",
        controls: {
          shade: {
            kind: "choice",
            label: "Shade",
            options: ["sky", "pale sky", "deep sky"],
            default: "sky",
          },
          open: {
            kind: "range",
            label: "Opens by",
            min: 0,
            max: 40,
            step: 1,
            unit: "°",
            default: 20,
          },
          peek: { kind: "range", label: "Peek", min: 0, max: 40, step: 1, unit: "px", default: 12 },
          lift: {
            kind: "range",
            label: "Stamp lift",
            min: 10,
            max: 70,
            step: 1,
            unit: "%",
            default: 40,
          },
          frost: {
            kind: "range",
            label: "Frost",
            min: 0,
            max: 24,
            step: 1,
            unit: "px",
            default: 10,
          },
          stamps: { kind: "choice", label: "On open", options: ["rise", "fan"], default: "rise" },
        },
      },
    ],
  },
};
