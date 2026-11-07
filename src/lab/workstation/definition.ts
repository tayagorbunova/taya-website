import type { Control, Exploration } from "../types.ts";

const look: Control = {
  kind: "choice",
  label: "Sketch",
  options: ["pencil", "blueprint", "wireframe"],
  default: "pencil",
};
const wobble: Control = {
  kind: "range",
  label: "Wobble",
  min: 0,
  max: 6,
  step: 0.5,
  unit: "px",
  default: 2,
};

export const workstation: Exploration = {
  id: "workstation",
  title: "Workstation",
  stage: {
    kind: "versions",
    versions: [
      {
        id: "memo",
        name: "Memo",
        controls: {
          look,
          wobble,
          marks: {
            kind: "choice",
            label: "Marks",
            options: ["numbers", "labels", "hidden"],
            default: "numbers",
          },
          side: {
            kind: "choice",
            label: "Memo",
            options: ["right", "left", "below"],
            default: "right",
          },
        },
      },
      {
        id: "playable",
        name: "Playable",
        controls: {
          look,
          wobble,
          notes: { kind: "choice", label: "Notes", options: ["pins", "hidden"], default: "pins" },
          pace: {
            kind: "range",
            label: "Reply pace",
            min: 400,
            max: 3000,
            step: 100,
            unit: "ms",
            default: 1400,
          },
        },
      },
      {
        id: "xray",
        name: "X-ray",
        controls: {
          look,
          wobble,
          lens: {
            kind: "range",
            label: "Lens",
            min: 100,
            max: 340,
            step: 10,
            unit: "px",
            default: 200,
          },
          mode: { kind: "choice", label: "Mode", options: ["lens", "split"], default: "lens" },
        },
      },
      {
        id: "exploded",
        name: "Exploded",
        controls: {
          look,
          spread: {
            kind: "range",
            label: "Spread",
            min: 20,
            max: 160,
            step: 5,
            unit: "px",
            default: 90,
          },
          tilt: { kind: "range", label: "Tilt", min: 20, max: 70, step: 1, unit: "°", default: 52 },
        },
      },
      {
        id: "timelapse",
        name: "Time-lapse",
        controls: {
          look,
          wobble,
          autoplay: { kind: "choice", label: "Autoplay", options: ["off", "on"], default: "off" },
        },
      },
      {
        id: "zoom",
        name: "Zoom",
        controls: {
          look,
          speed: {
            kind: "range",
            label: "Zoom speed",
            min: 400,
            max: 2400,
            step: 100,
            unit: "ms",
            default: 1200,
          },
        },
      },
    ],
  },
};
