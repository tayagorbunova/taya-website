import type { TabId } from "../shared/data";
import { REGIONS, rectStyle, type Rect, type RegionId } from "../shared/layout";
import { PARTS, findPart } from "../shared/parts";

// One measured piece of the console, in scene pixels
export type Outline = Rect & { id: string; label: string; ds: boolean; zone: RegionId };

// The drawing sheet is a little larger than the console: dimensions run along the right and bottom margins
export const MARGIN = 30;
export const STRIP = {
  x: 0,
  y: REGIONS.rail.h + MARGIN,
  w: REGIONS.topbar.x + REGIONS.topbar.w,
  h: 40,
};
export const STAGE = { width: STRIP.w + MARGIN, height: STRIP.y + STRIP.h };

const UTILS = [
  "api clients",
  "auth",
  "permissions",
  "forms",
  "hotkeys",
  "analytics",
  "error tracking",
];

// The Profile tab has no part of its own; it belongs to the panel
const PROFILE_PKG = "@ws/widgets/profile";

export function widgetPkg(tab: TabId) {
  return tab === "profile"
    ? PROFILE_PKG
    : (PARTS.find((part) => part.tab === tab)?.pkg ?? findPart("panel").pkg);
}

type Dim = { from: number; to: number; at: number; label: string };

const HORIZONTAL: Dim[] = [
  {
    from: REGIONS.rail.x,
    to: REGIONS.chat.x,
    at: REGIONS.rail.h + 15,
    label: String(REGIONS.rail.w),
  },
  {
    from: REGIONS.chat.x,
    to: REGIONS.panel.x,
    at: REGIONS.rail.h + 15,
    label: String(REGIONS.chat.w),
  },
  {
    from: REGIONS.panel.x,
    to: REGIONS.panel.x + REGIONS.panel.w,
    at: REGIONS.rail.h + 15,
    label: String(REGIONS.panel.w),
  },
];

const VERTICAL: Dim[] = [
  { from: REGIONS.topbar.y, to: REGIONS.tabs.y, at: STRIP.w + 15, label: String(REGIONS.topbar.h) },
  { from: REGIONS.tabs.y, to: REGIONS.widget.y, at: STRIP.w + 15, label: String(REGIONS.tabs.h) },
  {
    from: REGIONS.widget.y,
    to: REGIONS.widget.y + REGIONS.widget.h,
    at: STRIP.w + 15,
    label: String(REGIONS.widget.h),
  },
];

function inset({ x, y, w, h }: Rect, by: number): Rect {
  return { x: x + by, y: y + by, w: w - by * 2, h: h - by * 2 };
}

function edge(outlines: Outline[], label: string, side: "right" | "left", fallback: number) {
  const found = outlines.filter((outline) => outline.label === label);

  if (found.length === 0) {
    return fallback;
  }

  return side === "right"
    ? Math.max(...found.map((o) => o.x + o.w))
    : Math.min(...found.map((o) => o.x));
}

// What the console is built from, drawn at the same scene coordinates as the console itself
export function XrayUnder({ tab, outlines }: { tab: TabId; outlines: Outline[] }) {
  const chat = REGIONS.chat;
  // Region labels go in the gaps the measured pieces leave
  const topbarFrom = edge(outlines, "<CustomerTab>", "right", 520) + 16;
  const topbarTo =
    Math.min(...outlines.filter((o) => o.zone === "topbar" && o.ds).map((o) => o.x), 960) - 16;
  const tabsFrom = edge(outlines, "<Tab>", "right", 940) + 14;
  const tabsRoom = REGIONS.tabs.x + REGIONS.tabs.w - 12 - tabsFrom;
  const composerTop = outlines.find((o) => o.label === "<Composer>")?.y ?? 636;
  const flowX = chat.x + chat.w - 56;

  return (
    <div className="xray__under wsk-sketchy">
      <div
        className="xray__sheet"
        style={rectStyle({ x: 0, y: 0, w: STRIP.w, h: REGIONS.rail.h })}
      />

      {/* Regions */}
      {(["rail", "topbar", "chat", "tabs", "widget"] as const).map((id) => (
        <div
          key={id}
          className="xray__box"
          data-region={id}
          style={rectStyle(inset(REGIONS[id], 3))}
        />
      ))}

      <div className="xray__label xray__label--vertical" style={{ left: 8, top: 340 }}>
        <b>@ws/widgets/menu</b>
        <span>one package, every host app</span>
      </div>

      <div
        className="xray__label xray__label--center"
        style={{ left: topbarFrom, top: 9, width: Math.max(0, topbarTo - topbarFrom) }}
      >
        <b>@ws/console</b>
        <span>host app: tabs, hotkeys, MobX stores</span>
      </div>

      <div className="xray__label" style={{ left: chat.x + 18, top: chat.y + 76 }}>
        <b>@ws/widgets/chat</b>
        <span>WebSocket stream → ChatStore</span>
      </div>

      {tabsRoom > 60 && (
        <div
          className="xray__label xray__label--end"
          style={{ left: tabsFrom, top: REGIONS.tabs.y + 7, width: tabsRoom }}
        >
          <b>@ws/widgets</b>
          {tabsRoom > 170 && <span>40+ widgets, loaded at runtime</span>}
        </div>
      )}

      <div
        className="xray__label"
        style={{ left: REGIONS.widget.x + 18, top: REGIONS.widget.y + REGIONS.widget.h - 48 }}
        key={tab}
      >
        <b>{widgetPkg(tab)}</b>
        <span>
          its own package, built from <i className="xray__hot">@ws/ui</i> (React Aria)
        </span>
      </div>

      {/* The chat's data flow: events in from the socket, through the store, out to the list; replies go back the other way */}
      <div
        className="xray__node xray__node--pill"
        style={{ left: chat.x + 32, top: chat.y + 130, width: 150 }}
      >
        WebSocket
      </div>
      <div className="xray__node" style={{ left: chat.x + 32, top: chat.y + 220, width: 200 }}>
        <b>ChatStore</b>
        <span className="xray__tag">MobX</span>
        <code>messages[]</code>
        <code>drafts</code>
        <code>pinned</code>
      </div>
      {[
        { x: chat.x + 32, y: chat.y + 400, w: 180, label: "<Message>" },
        { x: chat.x + 180, y: chat.y + 452, w: 170, label: "" },
        { x: chat.x + 32, y: chat.y + 504, w: 150, label: "" },
      ].map((bubble) => (
        <div
          key={bubble.y}
          className="xray__bubble"
          style={{ left: bubble.x, top: bubble.y, width: bubble.w }}
          data-label={bubble.label || undefined}
        />
      ))}
      <div className="xray__note" style={{ left: chat.x + chat.w - 24, top: chat.y + 230 }}>
        ↕ resizable, remembers its width
      </div>

      {/* Measured pieces: the design-system ones in the accent colour */}
      {outlines.map((outline) => (
        <div
          key={outline.id}
          className="xray__outline"
          data-ds={outline.ds || undefined}
          style={rectStyle(outline)}
        >
          {outline.label && <span>{outline.label}</span>}
        </div>
      ))}

      {/* Everything under the UI */}
      <div className="xray__strip" style={rectStyle(STRIP)}>
        <b>@ws/utils</b>
        {UTILS.map((item) => (
          <span key={item} className="xray__chip">
            {item}
          </span>
        ))}
        <span className="xray__strip-note">↑ shared by 40+ widgets</span>
      </div>

      <svg className="xray__lines" width={STAGE.width} height={STAGE.height} aria-hidden="true">
        <defs>
          <marker
            id="xray-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path className="xray__arrowhead" d="M0 1L9 5L0 9z" />
          </marker>
        </defs>

        <g className="xray__flow">
          <path
            d={`M${chat.x + 107} ${chat.y + 162}V${chat.y + 218}`}
            markerEnd="url(#xray-arrow)"
          />
          <text x={chat.x + 116} y={chat.y + 194}>
            onmessage
          </text>
          <path
            d={`M${chat.x + 232} ${chat.y + 270}C${chat.x + 330} ${chat.y + 280} ${chat.x + 300} ${chat.y + 380} ${chat.x + 214} ${chat.y + 402}`}
            markerEnd="url(#xray-arrow)"
          />
          <text x={chat.x + 268} y={chat.y + 350}>
            observer
          </text>
          <path
            className="xray__flow-back"
            d={`M${flowX} ${composerTop - 2}V${chat.y + 146}H${chat.x + 186}`}
            markerEnd="url(#xray-arrow)"
          />
          <text x={flowX + 6} y={composerTop - 14}>
            send()
          </text>
        </g>

        <g className="xray__dims">
          {HORIZONTAL.map((dim) => (
            <g key={dim.from}>
              <path
                d={`M${dim.from} ${dim.at - 8}v16M${dim.to} ${dim.at - 8}v16M${dim.from + 2} ${dim.at}H${dim.to - 2}`}
              />
              <text x={(dim.from + dim.to) / 2} y={dim.at + 3.5}>
                {dim.label}
              </text>
            </g>
          ))}
          {VERTICAL.map((dim) => (
            <g key={dim.from}>
              <path
                d={`M${dim.at - 8} ${dim.from}h16M${dim.at - 8} ${dim.to}h16M${dim.at} ${dim.from + 2}V${dim.to - 2}`}
              />
              <text
                x={dim.at}
                y={(dim.from + dim.to) / 2}
                transform={`rotate(-90 ${dim.at} ${(dim.from + dim.to) / 2})`}
                dy="3.5"
              >
                {dim.label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
