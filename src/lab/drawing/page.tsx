import { useExploration } from "../use-exploration";
import { Axonometric } from "./axonometric";
import { Sheet } from "./sheet";
import "./drawing.css";

export default function DrawingPage() {
  const { current, values, key } = useExploration("drawing");
  const labelled = values.detail !== "outline";
  const colour = String(current === "cyanotype" ? values.tone : values.line);

  return (
    <main className="dr-page" data-version={current} data-colour={colour}>
      {current === "axonometric" ? (
        <Axonometric key={key} labelled={labelled} spread={Number(values.spread)} />
      ) : (
        <Sheet key={key} labelled={labelled} grid={values.grid === "on"} />
      )}
    </main>
  );
}
