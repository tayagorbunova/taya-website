import { useState, type CSSProperties, type ReactNode } from "react";
import type { VersionProps } from "../../version-props";
import { Avatar, Badge, Button, Checkbox, Field, Scribble, Toggle } from "../shared/atoms";
import { Console } from "../shared/console";
import { REGIONS, SCENE, type Rect, type RegionId } from "../shared/layout";
import { OVERVIEW, findPart, type PartId } from "../shared/parts";
import { Fit, SketchPage } from "../shared/sketch";
import "./exploded.css";

// The drawing sheet the exploded view sits on
const W = 1640;
const H = 1000;
const PERSPECTIVE = 3200;
const TURN = -30;
const LIFT = 44;
// Where the stack may sit when taken apart (it overlaps the empty corners of the left column) and when put back together
const APART: Rect = { x: 300, y: 40, w: 990, h: 920 };
const TOGETHER: Rect = { x: 430, y: 150, w: 1170, h: 720 };
const LABEL_X = 1318;
const LABEL_GAP = 76;

type LayerId = "shell" | "chat" | "widgets" | "ui" | "utils";

type Layer = {
  id: LayerId;
  title: string;
  pkg: string;
  parts: PartId[];
  // The console regions drawn on this layer, if it's a console layer
  only?: RegionId[];
  // What the hover target covers, in scene pixels on the layer
  hits: Rect[];
  // Where the leader line touches the layer
  anchor: { x: number; y: number };
};

const PLATE: Rect = { x: 0, y: 0, w: SCENE.width, h: SCENE.height };

// Top to bottom
const LAYERS: Layer[] = [
  {
    id: "shell",
    title: "Shell",
    pkg: "@ws/console + @ws/widgets/menu",
    parts: ["shell", "rail"],
    only: ["rail", "topbar"],
    hits: [REGIONS.rail, REGIONS.topbar],
    anchor: { x: 1080, y: 24 },
  },
  {
    id: "chat",
    title: "Chat",
    pkg: "@ws/widgets/chat",
    parts: ["chat"],
    only: ["chat"],
    hits: [REGIONS.chat],
    anchor: { x: 520, y: 70 },
  },
  {
    id: "widgets",
    title: "Widgets",
    pkg: "@ws/widgets · 40+ widgets",
    parts: ["panel"],
    only: ["tabs", "widget"],
    hits: [REGIONS.panel],
    anchor: { x: 1120, y: 420 },
  },
  {
    id: "ui",
    title: "Design system",
    pkg: "@ws/ui · React Aria",
    parts: ["design-system"],
    hits: [PLATE],
    anchor: { x: 1120, y: 560 },
  },
  {
    id: "utils",
    title: "Platform library",
    pkg: "@ws/utils",
    parts: ["platform"],
    hits: [PLATE],
    anchor: { x: 1120, y: 640 },
  },
];

const PLATFORM = [
  "API clients",
  "Auth and permissions",
  "Forms",
  "Analytics",
  "Error tracking",
  "Hotkeys",
  "WebSockets",
];

// The stack's transform, mirrored here so labels and hover targets can be placed in flat scene pixels
type Pose = { tilt: number; turn: number; gap: number; s: number; tx: number; ty: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

function layerZ(index: number, gap: number) {
  return ((LAYERS.length - 1) / 2 - index) * gap;
}

// rotateX(tilt) rotateZ(turn) on a point of a layer, relative to the stack centre
function rotate(tilt: number, turn: number, z: number, x: number, y: number) {
  const r = rad(turn);
  const t = rad(tilt);
  const x1 = x * Math.cos(r) - y * Math.sin(r);
  const y1 = x * Math.sin(r) + y * Math.cos(r);

  return { x: x1, y: y1 * Math.cos(t) - z * Math.sin(t), z: y1 * Math.sin(t) + z * Math.cos(t) };
}

function project(pose: Pose, z: number, x: number, y: number) {
  const p = rotate(pose.tilt, pose.turn, z, x - SCENE.width / 2, y - SCENE.height / 2);
  const k = PERSPECTIVE / (PERSPECTIVE - pose.s * p.z);

  return { x: W / 2 + (pose.tx + pose.s * p.x) * k, y: H / 2 + (pose.ty + pose.s * p.y) * k };
}

// Scales and moves the stack so its outline fits the box
function fit(tilt: number, turn: number, gap: number, box: Rect): Pose {
  const xs: number[] = [];
  const ys: number[] = [];

  LAYERS.forEach((_, index) => {
    for (const [x, y] of [
      [0, 0],
      [SCENE.width, 0],
      [0, SCENE.height],
      [SCENE.width, SCENE.height],
    ]) {
      const p = rotate(tilt, turn, layerZ(index, gap), x! - SCENE.width / 2, y! - SCENE.height / 2);

      xs.push(p.x);
      ys.push(p.y);
    }
  });

  const [left, right, top, bottom] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const s = Math.min(1, box.w / (right - left), box.h / (bottom - top));

  return {
    tilt,
    turn,
    gap,
    s,
    tx: box.x + box.w / 2 - W / 2 - (s * (left + right)) / 2,
    ty: box.y + box.h / 2 - H / 2 - (s * (top + bottom)) / 2,
  };
}

function quad(pose: Pose, z: number, { x, y, w, h }: Rect) {
  return [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ]
    .map(([px, py]) => {
      const p = project(pose, z, px!, py!);

      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");
}

// Label heights follow their anchors, pushed apart so they never overlap
function spreadLabels(ys: number[]) {
  const order = ys.map((y, index) => ({ y, index })).sort((a, b) => a.y - b.y);

  order.forEach((item, i) => {
    if (i > 0) {
      item.y = Math.max(item.y, order[i - 1]!.y + LABEL_GAP);
    }
  });

  const overflow = order[order.length - 1]!.y - (H - 150);

  if (overflow > 0) {
    order.forEach((item) => (item.y -= overflow));
  }

  order.forEach((item, i) => {
    item.y = Math.max(item.y, 40 + i * LABEL_GAP);
  });

  const placed: number[] = [];

  for (const item of order) {
    placed[item.index] = item.y;
  }

  return placed;
}

function LayerNote({ layer }: { layer: Layer }) {
  const [main, ...more] = layer.parts.map(findPart);

  return (
    <div className="exp__note-body" key={layer.id}>
      <p className="exp__eyebrow wsk-hand">
        Layer {LAYERS.indexOf(layer) + 1} · {main!.pkg}
      </p>
      <h3 className="exp__note-title wsk-hand">{main!.title}</h3>
      <p className="exp__note-summary">{main!.summary}</p>
      {main!.story.map((line) => (
        <p key={line} className="exp__note-line">
          {line}
        </p>
      ))}
      {more.map((part) => (
        <p key={part.id} className="exp__note-line">
          <strong>{part.title}.</strong> {part.story[1] ?? part.story[0]}
        </p>
      ))}
      <p className="exp__note-tags">
        {main!.tags.map((tag) => (
          <span key={tag} className="wsk-tag">
            {tag}
          </span>
        ))}
      </p>
    </div>
  );
}

function DefaultNote({ flat }: { flat: boolean }) {
  return (
    <div className="exp__note-body exp__note-body--quiet" key={flat ? "flat" : "apart"}>
      <p className="exp__hint wsk-hand">
        {flat
          ? "One screen again. Click anywhere to take it apart."
          : "Hover a layer to read about it. Click anywhere to put it back together."}
      </p>
      <p className="exp__note-small">{OVERVIEW.note}</p>
    </div>
  );
}

function Specimen({ name, children }: { name: string; children: ReactNode }) {
  return (
    <figure className="exp__specimen">
      <figcaption>{name}</figcaption>
      <div className="exp__specimen-row">{children}</div>
    </figure>
  );
}

// Layer 4: the design system laid out like a component sheet
function DesignSheet() {
  return (
    <section className="exp__plate exp__sheet">
      <header className="exp__plate-head">
        <strong className="wsk-hand">@ws/ui</strong>
        <span>Design system, built on React Aria</span>
        <span className="exp__plate-spacer" />
        <Badge tone="quiet">keyboard + screen reader</Badge>
      </header>
      <div className="exp__specimens">
        <Specimen name="Button">
          <Button>Default</Button>
          <Button primary>Primary</Button>
          <Button disabled>Disabled</Button>
        </Specimen>
        <Specimen name="Badge">
          <Badge>Default</Badge>
          <Badge tone="accent">On hold</Badge>
          <Badge tone="quiet">Quiet</Badge>
        </Specimen>
        <Specimen name="Checkbox">
          <Checkbox checked={false} />
          <Checkbox checked />
          <Checkbox checked />
        </Specimen>
        <Specimen name="Toggle">
          <Toggle on={false} />
          <Toggle on />
        </Specimen>
        <Specimen name="Field">
          <Field label="Company">
            <Scribble width={110} />
          </Field>
          <Field label="Director">
            <Scribble width={80} />
          </Field>
        </Specimen>
        <Specimen name="Avatar">
          <Avatar initials="MH" size={28} />
          <Avatar initials="TB" size={36} />
          <Avatar initials="TG" size={44} />
        </Specimen>
      </div>
    </section>
  );
}

// Layer 5: the library under the UI
function PlatformPlate() {
  return (
    <section className="exp__plate exp__platform">
      <header className="exp__plate-head">
        <strong className="wsk-hand">@ws/utils</strong>
        <span>Platform library, shared by every widget</span>
      </header>
      <ul className="exp__boxes">
        {PLATFORM.map((name) => (
          <li key={name} className="exp__box">
            <strong>{name}</strong>
            <Scribble width="80%" />
            <Scribble width="55%" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function LayerFace({ layer }: { layer: Layer }) {
  if (layer.only) {
    return <Console only={layer.only} />;
  }

  if (layer.id === "ui") {
    return <DesignSheet />;
  }

  return <PlatformPlate />;
}

export function Exploded({ values }: VersionProps) {
  const look = String(values.look);
  const spread = Number(values.spread);
  const tilt = Number(values.tilt);
  const [flat, setFlat] = useState(false);
  const [hovered, setHovered] = useState<LayerId | null>(null);
  const apart = fit(tilt, TURN, spread, APART);
  // A hair of gap when flat keeps the layers from fighting over the same depth
  const pose = flat ? fit(0, 0, 0.6, TOGETHER) : apart;
  const active = flat ? null : hovered;
  const activeLayer = LAYERS.find((layer) => layer.id === active);

  const anchors = LAYERS.map((layer, index) =>
    project(
      apart,
      layerZ(index, spread) + (layer.id === active ? LIFT : 0),
      layer.anchor.x,
      layer.anchor.y,
    ),
  );
  const labelYs = spreadLabels(anchors.map((anchor) => anchor.y));

  const stackStyle: CSSProperties = {
    left: W / 2 - SCENE.width / 2,
    top: H / 2 - SCENE.height / 2,
    transform: `translate(${pose.tx}px, ${pose.ty}px) scale3d(${pose.s}, ${pose.s}, ${pose.s}) rotateX(${pose.tilt}deg) rotateZ(${pose.turn}deg)`,
  };

  function toggle() {
    setFlat((current) => !current);
    setHovered(null);
  }

  function hoverProps(id: LayerId) {
    return {
      onPointerEnter: () => setHovered(id),
      onPointerLeave: () => setHovered((current) => (current === id ? null : current)),
    };
  }

  return (
    <SketchPage look={look} wobble={0} version="exploded">
      <Fit width={W} height={H}>
        <div
          className="exp"
          data-flat={flat || undefined}
          data-hover={active ?? undefined}
          onClick={toggle}
        >
          <div className="exp__stage" style={{ perspective: PERSPECTIVE }}>
            <div className="exp__stack" style={stackStyle}>
              {LAYERS.map((layer, index) => (
                <div
                  key={layer.id}
                  className="exp__layer"
                  data-layer={layer.id}
                  data-hover={layer.id === active || undefined}
                  data-above={(activeLayer && index < LAYERS.indexOf(activeLayer)) || undefined}
                  style={{
                    transform: `translateZ(${layerZ(index, pose.gap) + (layer.id === active ? LIFT : 0)}px)`,
                  }}
                >
                  <LayerFace layer={layer} />
                </div>
              ))}
            </div>
          </div>

          {/* Hover targets, drawn flat where each layer rests so a lifted layer never slides out from under the pointer */}
          <svg className="exp__hits" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            {[...LAYERS].reverse().map((layer) => {
              const z = layerZ(LAYERS.indexOf(layer), spread);

              return (
                <g key={layer.id} {...hoverProps(layer.id)}>
                  {layer.hits.map((rect) => (
                    <polygon key={`${rect.x}-${rect.y}`} points={quad(apart, z, rect)} />
                  ))}
                </g>
              );
            })}
          </svg>

          <svg className="exp__leaders" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            {LAYERS.map((layer, index) => {
              const anchor = anchors[index]!;
              const y = labelYs[index]!;

              return (
                <g key={layer.id} data-hover={layer.id === active || undefined}>
                  <circle cx={anchor.x} cy={anchor.y} r={4} />
                  <polyline
                    points={`${anchor.x},${anchor.y} ${LABEL_X - 34},${y} ${LABEL_X - 8},${y}`}
                  />
                </g>
              );
            })}
          </svg>

          <ol className="exp__labels">
            {LAYERS.map((layer, index) => (
              <li key={layer.id} style={{ left: LABEL_X, top: labelYs[index] }}>
                <button
                  type="button"
                  className="exp__label"
                  data-hover={layer.id === active || undefined}
                  tabIndex={flat ? -1 : undefined}
                  onFocus={() => setHovered(layer.id)}
                  onBlur={() => setHovered(null)}
                  {...hoverProps(layer.id)}
                >
                  <span className="exp__label-title wsk-hand">
                    <span className="exp__label-number">{index + 1}</span> {layer.title}
                  </span>
                  <span className="exp__label-pkg">{layer.pkg}</span>
                </button>
              </li>
            ))}
          </ol>

          <header className="exp__caption">
            <p className="exp__eyebrow wsk-hand">{OVERVIEW.where}</p>
            <h2 className="exp__title wsk-hand">The console, taken apart</h2>
            <p className="exp__line">{OVERVIEW.lines[1]}</p>
            <button
              type="button"
              className="exp__toggle wsk-hand"
              onClick={(event) => {
                event.stopPropagation();
                toggle();
              }}
            >
              {flat ? "Take it apart" : "Put it back together"}
            </button>
          </header>

          <aside className="exp__note" data-open={activeLayer ? true : undefined}>
            {activeLayer ? <LayerNote layer={activeLayer} /> : <DefaultNote flat={flat} />}
          </aside>

          <dl className="exp__block">
            <div>
              <dt>Drawing</dt>
              <dd>Workstation, assembly</dd>
            </div>
            <div>
              <dt>Layers</dt>
              <dd>5</dd>
            </div>
            <div>
              <dt>Scale</dt>
              <dd>Not to scale</dd>
            </div>
            <div>
              <dt>Data</dt>
              <dd>All invented</dd>
            </div>
          </dl>
        </div>
      </Fit>
    </SketchPage>
  );
}
