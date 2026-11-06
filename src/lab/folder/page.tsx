import { useExploration } from "../use-exploration";
import { TabFolder } from "./tab-folder";

const SHADES: Record<string, { colour: string; text: string }> = {
  sky: { colour: "#79c2f5", text: "#0b2540" },
  "pale sky": { colour: "#b9e0fc", text: "#0b2540" },
  "deep sky": { colour: "#2f97e8", text: "#ffffff" },
};

export default function FolderPage() {
  const { values, key } = useExploration("folder");
  const shade = SHADES[String(values.shade)] ?? SHADES.sky!;

  return (
    <TabFolder
      key={key}
      colour={shade.colour}
      text={shade.text}
      open={Number(values.open)}
      peek={Number(values.peek)}
      lift={Number(values.lift)}
      frost={Number(values.frost)}
      stamps={String(values.stamps)}
    />
  );
}
