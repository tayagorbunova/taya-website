import type { Control, Exploration } from "../types.ts";

function range(
  label: string,
  [min, max, step]: [number, number, number],
  value: number,
  unit: string,
): Control {
  return { kind: "range", label, min, max, step, unit, default: value };
}

function choice(label: string, options: [string, ...string[]]): Control {
  return { kind: "choice", label, options, default: options[0] };
}

export const about: Exploration = {
  id: "about",
  title: "About page",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "label",
        name: "Label",
        controls: {
          width: range("Width", [140, 280, 5], 190, "px"),
          region: range("Region size", [10, 16, 0.5], 13, "px"),
          city: range("Town size", [18, 44, 1], 30, "px"),
          weight: choice("Town weight", ["medium", "bold"]),
          words: range("Text size", [12, 18, 0.5], 15, "px"),
        },
      },
    ],
  },
};
