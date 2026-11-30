import { CV, find, FOLDER, isPullUp, SCENE } from "./elements";

const OUTSET = -240;
const STEPS = 50;

function followFolder() {
  const folder = find(FOLDER);
  const moves = find(SCENE).getAnimations();
  const duration = Number(moves[0]?.effect?.getComputedTiming().duration ?? 0);

  function at(progress: number) {
    for (const move of moves) {
      move.currentTime = duration * progress;
    }

    return folder.getBoundingClientRect();
  }

  const start = at(0);
  const end = at(0.9999);

  function whenMoved(share: number) {
    const distance = Math.hypot(end.x - start.x, end.y - start.y) * share;

    for (let step = 0; step < STEPS; step += 1) {
      const now = at(step / STEPS);

      if (Math.hypot(now.x - start.x, now.y - start.y) >= distance) {
        return step / STEPS;
      }
    }

    return 1;
  }

  return { start, end, whenMoved, rewind: () => at(0) };
}

export function pathOf(change: "opening" | "closing", page: DOMRect) {
  const folder = followFolder();
  const [home, aside] =
    change === "opening" ? [folder.start, folder.end] : [folder.end, folder.start];
  const now = find(FOLDER).getBoundingClientRect();
  const paper = find(CV).getBoundingClientRect();
  const cv = new DOMRect(
    home.x + paper.x - now.x,
    home.y + paper.y - now.y,
    paper.width,
    paper.height,
  );
  const isUp = isPullUp();
  const small = isUp ? cv.width / page.width : cv.height / page.height;
  const centre = page.x + page.width / 2;
  const across = (isUp ? cv.x + cv.width / 2 : cv.right - (page.width * small) / 2) - centre;
  const down = cv.y - page.y;
  const depth = (isUp ? cv.y - home.y : home.right - cv.right) / small;
  const length = isUp ? page.height : page.width;
  const hidden = length + depth;
  const travel = (isUp ? aside.y - home.y + down : home.x - aside.x - across) / small;
  const out = hidden / travel;
  const turn = change === "opening" ? folder.whenMoved(out) : folder.whenMoved(1 - out) - 1 / STEPS;

  function inset(side: number) {
    return isUp
      ? `inset(${OUTSET}px ${OUTSET}px ${side}px)`
      : `inset(${OUTSET}px ${OUTSET}px ${OUTSET}px ${side}px)`;
  }

  function insideFolder(distance: number) {
    return (distance * small * find(FOLDER).offsetWidth) / now.width;
  }

  const inside = insideFolder(travel);

  folder.rewind();

  return {
    "--path-slide": isUp ? `0px ${down}px` : `${across}px 0px`,
    "--path-nudge": isUp ? `${across}px, 0px` : `0px, ${down}px`,
    "--path-small": String(small),
    "--path-hidden": inset(hidden),
    "--path-shown": inset(hidden - travel),
    "--path-turn": String(turn),
    "--path-length": `${insideFolder(length)}px`,
    "--path-inside": isUp ? `0px ${-inside}px` : `${inside}px 0px`,
  };
}
