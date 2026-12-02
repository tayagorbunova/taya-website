import { CV, find, FOLDER, isPullUp, root, SCENE } from "./elements";

const SHADOW_ROOM = 48;
const OFF_SCREEN = "100vw";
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

function notchAround(folder: DOMRect, page: DOMRect) {
  const outside = `-${OFF_SCREEN}`;
  const far = `calc(100% + ${OFF_SCREEN})`;
  const left = `${folder.left - page.left}px`;
  const right = `${folder.right - page.left}px`;
  const top = `${folder.top - page.top}px`;

  return `polygon(${outside} ${outside}, ${far} ${outside}, ${far} ${far}, ${right} ${far}, ${right} ${top}, ${left} ${top}, ${left} ${far}, ${outside} ${far})`;
}

export function stackPathOf(page: DOMRect) {
  return { "--path-cut": notchAround(find(FOLDER).getBoundingClientRect(), page) };
}

export function pinsOf(layers: string[]) {
  return Object.fromEntries(
    layers.map((layer) => {
      const { transform } = getComputedStyle(root, `::view-transition-group(${layer})`);

      return [`--path-${layer}`, `translate(var(--path-ahead)) ${transform}`];
    }),
  );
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
  const ride = { x: home.x - aside.x, y: home.y - aside.y };
  const slide = { x: (isUp ? 0 : across) - ride.x, y: (isUp ? down : 0) - ride.y };
  const travel = (isUp ? slide.y : -slide.x) / small;
  const out = hidden / travel;
  const turn = change === "opening" ? folder.whenMoved(out) : folder.whenMoved(1 - out) - 1 / STEPS;

  const cut = isUp
    ? notchAround(aside, page)
    : `inset(${-SHADOW_ROOM}px ${-SHADOW_ROOM}px ${-SHADOW_ROOM}px ${aside.right - page.x}px)`;

  function insideFolder(distance: number) {
    return (distance * small * find(FOLDER).offsetWidth) / now.width;
  }

  const inside = insideFolder(travel);

  folder.rewind();

  return {
    "--path-ride": `${ride.x}px ${ride.y}px`,
    "--path-cut": cut,
    "--path-ahead": change === "opening" ? `${-ride.x}px, ${-ride.y}px` : "0px, 0px",
    "--path-slide": `${slide.x}px ${slide.y}px`,
    "--path-nudge": isUp ? `${across}px, 0px` : `0px, ${down}px`,
    "--path-small": String(small),
    "--path-turn": String(turn),
    "--path-length": `${insideFolder(length)}px`,
    "--path-inside": isUp ? `0px ${-inside}px` : `${inside}px 0px`,
  };
}
