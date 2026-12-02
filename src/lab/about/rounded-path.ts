export type Point = [number, number];

function towards(from: Point, to: Point, share: number): Point {
  return [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share];
}

export function roundedPath(ring: Point[], rounding: number) {
  const share = rounding / 200;
  const corners = ring.map((corner, index) => {
    const start = towards(corner, ring.at(index - 1)!, share);
    const end = towards(corner, ring[(index + 1) % ring.length]!, share);

    return `${start.join(" ")}Q${corner.join(" ")} ${end.join(" ")}`;
  });

  return `M${corners.join("L")}Z`;
}
