import { useExploration } from "../use-exploration";
import { SETTLED } from "./definition";
import { Sleeve } from "./sleeve";

export default function SleevePage() {
  const { current, values, key } = useExploration("sleeve");

  return (
    <Sleeve
      key={key}
      cover={current === "inside" ? "off" : "on"}
      contents={current === "first-draft" ? "card" : "envelope"}
      values={current === "first-draft" ? values : { ...SETTLED, ...values }}
    />
  );
}
