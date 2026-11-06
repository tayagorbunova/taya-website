import { useExploration } from "../use-exploration";
import { Swivel } from "./swivel";

export default function SwivelPage() {
  const { current, values, key } = useExploration("swivel");

  return <Swivel key={key} version={current} values={values} />;
}
