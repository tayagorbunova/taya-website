import { useExploration } from "../use-exploration";
import { ManilaFolder } from "./manila-folder";

const CARDS: Record<string, { colour: string; text: string }> = {
  "chalk blue": { colour: "#a9c7e6", text: "#13253a" },
  manila: { colour: "#e8d5a6", text: "#2a2414" },
  sage: { colour: "#b8c7b1", text: "#1d2a1b" },
  tomato: { colour: "#e2553f", text: "#ffffff" },
  graphite: { colour: "#3b3b39", text: "#f4f2ec" },
};

export default function PaperPage() {
  const { current, values, key } = useExploration("paper");
  const card = CARDS[String(values.card)] ?? CARDS["chalk blue"]!;

  return (
    <ManilaFolder
      key={key}
      colour={card.colour}
      text={card.text}
      tab={String(values.tab)}
      grain={Number(values.grain)}
      open={Number(values.open)}
      lift={Number(values.lift)}
      isTied={current === "tied"}
    />
  );
}
