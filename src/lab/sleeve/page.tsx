import { useExploration } from "../use-exploration";
import { Sleeve, type Motion } from "./sleeve";

const MOTIONS: Record<string, Motion> = {
  "still-life": "slide",
  showroom: "swing",
  "after-dark": "pop",
};

export default function SleevePage() {
  const { current, values, key } = useExploration("sleeve");

  return <Sleeve key={key} motion={MOTIONS[current] ?? "slide"} values={values} />;
}
