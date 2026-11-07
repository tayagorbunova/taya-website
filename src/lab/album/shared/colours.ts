export const INKS = {
  red: "#e4321b",
  blue: "#1d4fd6",
  yellow: "#f3c300",
  green: "#0e8a4c",
  ink: "#161616",
  paper: "#ffffff",
  grey: "#d9d8d3",
} as const;

type Ink = keyof typeof INKS;

const SEQUENCES: Record<string, Ink[]> = {
  pops: [
    "ink",
    "paper",
    "red",
    "grey",
    "ink",
    "blue",
    "paper",
    "ink",
    "yellow",
    "grey",
    "green",
    "paper",
  ],
  "all colour": ["red", "blue", "yellow", "green"],
  mono: ["ink", "paper", "grey"],
};

const LIGHT_TEXT: Ink[] = ["red", "blue", "green", "ink"];

export type StampColour = {
  paper: string;
  text: string;
  edge: string;
};

export function stampColour(scheme: string, theme: string, number: number): StampColour {
  const sequence = SEQUENCES[scheme] ?? SEQUENCES.pops!;
  const ink = sequence[(number - 1) % sequence.length]!;
  const needsEdge = (theme === "light" && ink === "paper") || (theme === "dark" && ink === "ink");
  const edgeInk = theme === "light" ? "#cfcec8" : "#4a4a47";

  return {
    paper: INKS[ink],
    text: LIGHT_TEXT.includes(ink) ? "#ffffff" : "#161616",
    edge: needsEdge ? edgeInk : "none",
  };
}
