import type { Control, Exploration } from "../types.ts";

const line: Control = {
  kind: "choice",
  label: "Line",
  options: ["graphite", "ink", "slate"],
  default: "graphite",
};
const detail: Control = {
  kind: "choice",
  label: "Detail",
  options: ["labelled", "outline", "minimal"],
  default: "labelled",
};
const start: Control = {
  kind: "choice",
  label: "Start",
  options: ["sheet", "folder"],
  default: "sheet",
};
const speed: Control = {
  kind: "range",
  label: "Speed",
  min: 300,
  max: 1600,
  step: 50,
  unit: "ms",
  default: 800,
};

// The versions are sketch styles for the sheet; Start picks whether the folder comes first
export const inside: Exploration = {
  id: "inside",
  title: "Inside the folder",
  stage: {
    kind: "versions",
    versions: [
      { id: "line", name: "Line", controls: { line, detail, start, speed } },
      { id: "greybox", name: "Greybox", controls: { line, detail, start, speed } },
      { id: "graphite", name: "Graphite", controls: { line, detail, start, speed } },
    ],
  },
};
