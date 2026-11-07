type StampOutline = {
  width: number;
  height: number;
  notch: number;
};

function formatPoint(x: number, y: number) {
  return `${Number(x.toFixed(2))} ${Number(y.toFixed(2))}`;
}

function getNotchCenters(edgeLength: number, notch: number) {
  const firstCenter = notch * 2.5;
  const span = edgeLength - 2 * firstCenter;
  const gapCount = Math.max(1, Math.round(span / (notch * 3)));
  const spacing = span / gapCount;

  return Array.from({ length: gapCount + 1 }, (_, index) => firstCenter + index * spacing);
}

// Same geometry as Scend's stamp outline, with every measure derived from the notch radius.
export function stampOutlinePath({ width, height, notch }: StampOutline) {
  const corner = notch * 0.6;
  const notchArc = `A ${notch} ${notch} 0 0 0`;
  const cornerArc = `A ${corner} ${corner} 0 0 1`;
  const columns = getNotchCenters(width, notch);
  const rows = getNotchCenters(height, notch);
  const commands = [`M ${formatPoint(corner, 0)}`];

  for (const x of columns) {
    commands.push(`L ${formatPoint(x - notch, 0)}`, `${notchArc} ${formatPoint(x + notch, 0)}`);
  }

  commands.push(
    `L ${formatPoint(width - corner, 0)}`,
    `${cornerArc} ${formatPoint(width, corner)}`,
  );

  for (const y of rows) {
    commands.push(
      `L ${formatPoint(width, y - notch)}`,
      `${notchArc} ${formatPoint(width, y + notch)}`,
    );
  }

  commands.push(
    `L ${formatPoint(width, height - corner)}`,
    `${cornerArc} ${formatPoint(width - corner, height)}`,
  );

  for (const x of [...columns].reverse()) {
    commands.push(
      `L ${formatPoint(x + notch, height)}`,
      `${notchArc} ${formatPoint(x - notch, height)}`,
    );
  }

  commands.push(
    `L ${formatPoint(corner, height)}`,
    `${cornerArc} ${formatPoint(0, height - corner)}`,
  );

  for (const y of [...rows].reverse()) {
    commands.push(`L ${formatPoint(0, y + notch)}`, `${notchArc} ${formatPoint(0, y - notch)}`);
  }

  commands.push(`L ${formatPoint(0, corner)}`, `${cornerArc} ${formatPoint(corner, 0)}`, "Z");

  return commands.join(" ");
}
