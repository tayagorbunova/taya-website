import { useExploration } from "../use-exploration";
import { AboutFrame } from "./about-frame";
import aboutCss from "./about.css?raw";
import { Globe } from "./globe/globe";
import globeCss from "./globe/globe.css?raw";
import pinsCss from "./pins/pins.css?raw";
import { lookOf } from "./pop-up/look";
import popUpCss from "./pop-up/pop-up.css?raw";

const CSS = [aboutCss, globeCss, pinsCss, popUpCss].join("\n");

export default function AboutPage() {
  const { values, key } = useExploration("about");

  return (
    <AboutFrame css={CSS}>
      <Globe key={key} style={lookOf(values)} />
    </AboutFrame>
  );
}
