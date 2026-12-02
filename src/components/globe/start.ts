import { SETTLED } from "@/page-transition/settled";
import { startGlobe } from "./globe";

let running: { globe: HTMLElement; stop: () => void } | null = null;

function stopRemoved() {
  if (running !== null && !running.globe.isConnected) {
    running.stop();
    running = null;
  }
}

function startShown() {
  const globe = document.querySelector<HTMLElement>("[data-globe]");

  if (globe !== null && running === null) {
    running = { globe, stop: startGlobe(globe) };
  }
}

const STILL = matchMedia("(prefers-reduced-motion: reduce)");

document.addEventListener("astro:after-swap", () => {
  stopRemoved();

  if (STILL.matches) {
    startShown();
  }
});
document.addEventListener(SETTLED, startShown);

startShown();
