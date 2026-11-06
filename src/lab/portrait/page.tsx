import { useExploration } from "../use-exploration";
import { PortraitFolder, type PortraitVariant } from "./portrait-folder";

const SHADES: Record<string, { colour: string; text: string }> = {
  sky: { colour: "#79c2f5", text: "#0b2540" },
  "pale sky": { colour: "#b9e0fc", text: "#0b2540" },
  "deep sky": { colour: "#2f97e8", text: "#ffffff" },
};

function isVariant(value: string): value is PortraitVariant {
  return value === "top" || value === "side" || value === "elastic";
}

export default function PortraitPage() {
  const { current, values, key } = useExploration("portrait");
  const shade = SHADES[String(values.shade)] ?? SHADES.sky!;

  return (
    <PortraitFolder
      key={key}
      variant={isVariant(current) ? current : "top"}
      colour={shade.colour}
      text={shade.text}
      open={Number(values.open)}
      lift={Number(values.lift)}
      frost={Number(values.frost)}
    />
  );
}
