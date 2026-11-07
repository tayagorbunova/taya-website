import type { Controls, Exploration } from "../types.ts";

function controls(open: number): Controls {
  return {
    card: {
      kind: "choice",
      label: "Card",
      options: ["chalk blue", "manila", "sage", "tomato", "graphite"],
      default: "chalk blue",
    },
    tab: { kind: "choice", label: "Tab", options: ["left", "centre", "right"], default: "left" },
    grain: { kind: "range", label: "Grain", min: 0, max: 40, step: 1, unit: "%", default: 10 },
    open: { kind: "range", label: "Opens by", min: 0, max: 30, step: 1, unit: "°", default: open },
    lift: { kind: "range", label: "Stamp lift", min: 10, max: 70, step: 1, unit: "%", default: 42 },
  };
}

export const paper: Exploration = {
  id: "paper",
  title: "Paper folder",
  stage: {
    kind: "versions",
    versions: [
      { id: "folder", name: "Folder", controls: controls(16) },
      { id: "tied", name: "Folder, tied", controls: controls(16) },
    ],
  },
};
