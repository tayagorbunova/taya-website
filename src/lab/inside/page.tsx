import { useExploration } from "../use-exploration";
import { Inside } from "./inside";

export default function InsidePage() {
  const { current, values, key } = useExploration("inside");

  return (
    <Inside
      key={key}
      start={values.start === "folder" ? "folder" : "sheet"}
      sketch={current}
      colour={String(values.line)}
      detail={String(values.detail)}
      speed={Number(values.speed)}
    />
  );
}
