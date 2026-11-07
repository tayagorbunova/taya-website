import type { Controls, Exploration } from "../types.ts";

function controls(open: number): Controls {
  return {
    shade: {
      kind: "choice",
      label: "Shade",
      options: ["sky", "pale sky", "deep sky"],
      default: "sky",
    },
    open: { kind: "range", label: "Opens by", min: 0, max: 30, step: 1, unit: "°", default: open },
    lift: { kind: "range", label: "Stamp lift", min: 10, max: 70, step: 1, unit: "%", default: 42 },
    frost: { kind: "range", label: "Frost", min: 0, max: 24, step: 1, unit: "px", default: 10 },
  };
}

export const portrait: Exploration = {
  id: "portrait",
  title: "Portrait folder",
  stage: {
    kind: "versions",
    versions: [
      { id: "top", name: "Over the top", controls: controls(14) },
      { id: "side", name: "Side tabs", controls: controls(16) },
      { id: "elastic", name: "Elastic band", controls: controls(12) },
    ],
  },
};
