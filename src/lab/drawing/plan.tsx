import type { ReactNode } from "react";
import { TABS, type TabId } from "../workstation/shared/data";
import { REGIONS, type RegionId } from "../workstation/shared/layout";
import type { PartId } from "../workstation/shared/parts";

// The console as a technical drawing, in the same 1120 × 700 coordinates as the sketch.
// Structure only: shapes stand in for content, and a few labels when detail is "labelled".

export const TAB_SLOTS: Record<TabId, { x: number; w: number }> = {
  profile: { x: 536, w: 66 },
  accounts: { x: 608, w: 78 },
  compliance: { x: 692, w: 94 },
  tasks: { x: 792, w: 58 },
  history: { x: 856, w: 70 },
};

export const TAB_PARTS: Record<TabId, PartId> = {
  profile: "panel",
  accounts: "accounts",
  compliance: "compliance",
  tasks: "tasks",
  history: "timeline",
};

// The platform library is drawn as a foundation under the console, like a section drawing
export const FOUNDATION = { x: 0, y: 724, w: 1120, h: 18 };

type PlanProps = {
  tab: TabId;
  labelled: boolean;
  active: PartId | null;
  only?: RegionId[];
};

function Text({
  x,
  y,
  children,
  anchor,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "middle" | "end";
}) {
  return (
    <text className="dr-text" x={x} y={y} textAnchor={anchor}>
      {children}
    </text>
  );
}

// A line standing in for a line of text
function Line({
  x,
  y,
  w,
  faint,
}: {
  x: number;
  y: number;
  w: number;
  faint?: boolean | undefined;
}) {
  return <line className={faint ? "dr-faint" : "dr-line"} x1={x} y1={y} x2={x + w} y2={y} />;
}

function Label({
  x,
  y,
  w,
  text,
  labelled,
  faint,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  labelled: boolean;
  faint?: boolean | undefined;
}) {
  return labelled ? (
    <Text x={x} y={y + 4}>
      {text}
    </Text>
  ) : (
    <Line x={x} y={y} w={w} faint={faint} />
  );
}

export function Checkbox({ x, y, checked }: { x: number; y: number; checked?: boolean }) {
  return (
    <g className="dr-ds">
      <rect className="dr-line" x={x} y={y} width={14} height={14} rx={3} />
      {checked && <path className="dr-line dr-tick" d={`M${x + 3} ${y + 7.5}l3 3 5-6`} />}
    </g>
  );
}

export function Button({
  x,
  y,
  w,
  text,
  labelled,
  primary,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  labelled: boolean;
  primary?: boolean;
}) {
  return (
    <g className="dr-ds" data-primary={primary || undefined}>
      <rect className="dr-line dr-button" x={x} y={y} width={w} height={30} rx={5} />
      {labelled ? (
        <text className="dr-text dr-button-text" x={x + w / 2} y={y + 19} textAnchor="middle">
          {text}
        </text>
      ) : (
        <Line x={x + 16} y={y + 15} w={w - 32} faint />
      )}
    </g>
  );
}

export function Badge({
  x,
  y,
  w,
  text,
  labelled,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  labelled: boolean;
}) {
  return (
    <g className="dr-ds">
      <rect className="dr-line" x={x} y={y} width={w} height={20} rx={10} />
      {labelled && (
        <text className="dr-text dr-small" x={x + w / 2} y={y + 13.5} textAnchor="middle">
          {text}
        </text>
      )}
    </g>
  );
}

export function Toggle({ x, y, on }: { x: number; y: number; on?: boolean }) {
  return (
    <g className="dr-ds">
      <rect className="dr-line" x={x} y={y} width={30} height={16} rx={8} />
      <circle className="dr-line dr-solid" cx={on ? x + 22 : x + 8} cy={y + 8} r={5} />
    </g>
  );
}

const W = { x: 544, y: 116, w: 552 };

function Heading({ text, labelled }: { text: string; labelled: boolean }) {
  return labelled ? (
    <text className="dr-text dr-heading" x={W.x} y={W.y + 14}>
      {text}
    </text>
  ) : (
    <rect className="dr-fill" x={W.x} y={W.y + 4} width={150} height={10} rx={2} />
  );
}

function Profile({ labelled }: { labelled: boolean }) {
  return (
    <g>
      <Heading text="Bramble & Fern Ltd" labelled={labelled} />
      <Line x={W.x} y={W.y + 34} w={170} faint />
      <Badge x={980} y={W.y} w={62} text="Business" labelled={labelled} />
      <Badge x={1050} y={W.y} w={46} text="UK" labelled={labelled} />
      {[0, 1, 2].map((row) =>
        [0, 1].map((col) => (
          <g key={`${row}-${col}`}>
            <Line x={W.x + col * 284} y={W.y + 78 + row * 52} w={60} faint />
            <Line x={W.x + col * 284} y={W.y + 96 + row * 52} w={140 - row * 20} />
          </g>
        )),
      )}
      {[0, 1].map((row) => (
        <g key={row}>
          <rect
            className="dr-faint"
            x={W.x}
            y={W.y + 250 + row * 52}
            width={W.w}
            height={42}
            rx={5}
          />
          <circle className="dr-line" cx={W.x + 24} cy={W.y + 271 + row * 52} r={11} />
          <Line x={W.x + 48} y={W.y + 271 + row * 52} w={140} />
        </g>
      ))}
      <Button x={858} y={652} w={110} text="Edit details" labelled={labelled} />
      <Button x={976} y={652} w={120} text="Call customer" labelled={labelled} primary />
    </g>
  );
}

function Accounts({ labelled }: { labelled: boolean }) {
  return (
    <g>
      <rect className="dr-line" x={W.x} y={W.y} width={210} height={110} rx={6} />
      <Line x={W.x + 16} y={W.y + 22} w={70} faint />
      {labelled ? (
        <text className="dr-text dr-figure" x={W.x + 16} y={W.y + 62}>
          £12,480.20
        </text>
      ) : (
        <rect className="dr-fill" x={W.x + 16} y={W.y + 46} width={130} height={16} rx={2} />
      )}
      <Line x={W.x + 16} y={W.y + 88} w={100} faint />
      {[770, 941].map((x, index) => (
        <g key={x}>
          <rect className="dr-line" x={x} y={W.y} width={155} height={110} rx={6} />
          <rect className="dr-line" x={x + 14} y={W.y + 14} width={22} height={15} rx={3} />
          <Label
            x={x + 14}
            y={W.y + 52}
            w={70}
            text={index ? "•••• 0932" : "•••• 4417"}
            labelled={labelled}
          />
          <Line x={x + 14} y={W.y + 70} w={46} faint />
          <Toggle x={x + 111} y={W.y + 82} on />
        </g>
      ))}
      {labelled && (
        <text className="dr-text dr-small dr-caps" x={W.x} y={W.y + 150}>
          Transactions
        </text>
      )}
      {[0, 1, 2, 3, 4].map((row) => {
        const y = W.y + 164 + row * 48;

        return (
          <g key={row}>
            <circle className="dr-faint" cx={W.x + 14} cy={y + 22} r={12} />
            <Line x={W.x + 38} y={y + 16} w={[120, 90, 100, 110, 80][row]!} />
            <Line x={W.x + 38} y={y + 30} w={56} faint />
            {row === 0 && <Badge x={954} y={y + 12} w={62} text="on hold" labelled={labelled} />}
            <Line x={1036} y={y + 22} w={60} />
            <line className="dr-faint dr-divider" x1={W.x} y1={y + 46} x2={W.x + W.w} y2={y + 46} />
          </g>
        );
      })}
    </g>
  );
}

function Compliance({ labelled }: { labelled: boolean }) {
  const items = [
    "Business details",
    "Directors",
    "Owners and controllers",
    "Proof of address",
    "Nature of business",
  ];

  return (
    <g>
      <Heading text="Business review" labelled={labelled} />
      <Line x={W.x} y={W.y + 34} w={130} faint />
      <Badge x={1006} y={W.y} w={90} text="In progress" labelled={labelled} />
      <rect className="dr-line" x={W.x} y={W.y + 56} width={W.w} height={8} rx={4} />
      <rect className="dr-solid-fill" x={W.x} y={W.y + 56} width={W.w * 0.6} height={8} rx={4} />
      {items.map((item, row) => {
        const y = W.y + 84 + row * 52;

        return (
          <g key={item}>
            <rect className="dr-faint" x={W.x} y={y} width={W.w} height={42} rx={5} />
            <Checkbox x={W.x + 14} y={y + 14} checked={row < 3} />
            <Label
              x={W.x + 42}
              y={y + 21}
              w={110 + (row % 2) * 30}
              text={item}
              labelled={labelled}
            />
            <Line x={W.x + 400} y={y + 21} w={row < 3 ? 90 : 60} faint />
          </g>
        );
      })}
      <Button x={846} y={652} w={126} text="Request document" labelled={labelled} />
      <Button x={980} y={652} w={116} text="Review next" labelled={labelled} primary />
    </g>
  );
}

function Tasks({ labelled }: { labelled: boolean }) {
  return (
    <g>
      <Heading text="Tasks" labelled={labelled} />
      <Button x={1000} y={W.y} w={96} text="+ New task" labelled={labelled} />
      {["Confirm supplier payment", "Request proof of address", "Answer invoice question"].map(
        (task, row) => {
          const y = W.y + 50 + row * 54;

          return (
            <g key={task}>
              <rect className="dr-faint" x={W.x} y={y} width={W.w} height={44} rx={5} />
              <Checkbox x={W.x + 14} y={y + 15} checked={row === 0} />
              <Label x={W.x + 42} y={y + 22} w={150 - row * 20} text={task} labelled={labelled} />
              <Badge
                x={1022}
                y={y + 12}
                w={60}
                text={["Today", "Fri", "Next wk"][row]!}
                labelled={labelled}
              />
            </g>
          );
        },
      )}
      {labelled && (
        <text className="dr-text dr-small dr-caps" x={W.x} y={W.y + 236}>
          Dispute form
        </text>
      )}
      {[0, 1].map((row) =>
        [0, 1].map((col) => (
          <g key={`${row}-${col}`}>
            <Line x={W.x + col * 284} y={W.y + 262 + row * 70} w={60} faint />
            <rect
              className="dr-line dr-ds"
              x={W.x + col * 284}
              y={W.y + 274 + row * 70}
              width={268}
              height={32}
              rx={5}
            />
          </g>
        )),
      )}
    </g>
  );
}

function History({ labelled }: { labelled: boolean }) {
  const events = [
    "Chat",
    "Payment confirmed",
    "Document uploaded",
    "Receipt matched",
    "Check confirmed",
    "Note added",
  ];

  return (
    <g>
      <Heading text="Case timeline" labelled={labelled} />
      {["All", "Chat", "Docs", "Checks"].map((filter, index) => (
        <Badge key={filter} x={872 + index * 56} y={W.y} w={50} text={filter} labelled={labelled} />
      ))}
      <line
        className="dr-faint dr-dashed dr-divider"
        x1={W.x + 16}
        y1={W.y + 62}
        x2={W.x + 16}
        y2={W.y + 452}
      />
      {events.map((event, row) => {
        const y = W.y + 62 + row * 78;

        return (
          <g key={event}>
            <circle className="dr-line dr-paper" cx={W.x + 16} cy={y} r={14} />
            <rect
              className="dr-faint"
              x={W.x + 44}
              y={y - 22}
              width={W.w - 44}
              height={44}
              rx={5}
            />
            <Label
              x={W.x + 60}
              y={y}
              w={[180, 130, 150, 160, 140, 100][row]!}
              text={event}
              labelled={labelled}
            />
            <Line x={W.x + W.w - 70} y={y} w={50} faint />
          </g>
        );
      })}
    </g>
  );
}

const WIDGETS: Record<TabId, (props: { labelled: boolean }) => ReactNode> = {
  profile: Profile,
  accounts: Accounts,
  compliance: Compliance,
  tasks: Tasks,
  history: History,
};

const BUBBLES = [
  { x: 80, y: 330, w: 250, h: 46, lines: [200, 130] },
  { x: 304, y: 392, w: 200, h: 30, lines: [150] },
  { x: 150, y: 438, w: 284, h: 26, lines: [220], system: true },
  { x: 260, y: 480, w: 244, h: 46, lines: [200, 110] },
  { x: 80, y: 542, w: 140, h: 30, lines: [100] },
];

function xywh(region: RegionId) {
  const { x, y, w, h } = REGIONS[region];

  return { x, y, width: w, height: h };
}

export function Plan({ tab, labelled, active, only }: PlanProps) {
  const shows = (region: RegionId) => !only || only.includes(region);
  const Widget = WIDGETS[tab];
  const lit = (part: PartId) => (active === part ? "dr-region dr-lit" : "dr-region");
  // Marks the groups that stay in focus while a part is active; the tab strip stays with any widget
  const keeps = (...parts: PartId[]) => (active !== null && parts.includes(active)) || undefined;

  return (
    <g className="dr-plan">
      {shows("rail") && (
        <g data-part="rail" data-lit={keeps("rail")}>
          <rect className={lit("rail")} {...xywh("rail")} />
          <rect className="dr-line dr-solid-fill" x={14} y={14} width={36} height={36} rx={6} />
          {[0, 1, 2, 3, 4].map((index) => (
            <g key={index}>
              <rect
                className={index ? "dr-faint" : "dr-line"}
                x={14}
                y={74 + index * 46}
                width={36}
                height={36}
                rx={6}
              />
              <circle
                className={index ? "dr-faint" : "dr-line"}
                cx={32}
                cy={92 + index * 46}
                r={6}
              />
            </g>
          ))}
          <circle className="dr-line" cx={32} cy={670} r={14} />
          <line className="dr-line dr-divider" x1={64} y1={0} x2={64} y2={700} />
        </g>
      )}

      {shows("topbar") && (
        <g data-part="shell" data-lit={keeps("shell")}>
          <rect className={lit("shell")} {...xywh("topbar")} />
          {["Bramble & Fern", "Otter Bakery", "Kiln Studio"].map((name, index) => {
            const x = 76 + index * 160;

            return (
              <g key={name}>
                <rect
                  className={index ? "dr-faint" : "dr-line"}
                  x={x}
                  y={9}
                  width={152}
                  height={30}
                  rx={5}
                />
                <Label x={x + 12} y={24} w={80} text={name} labelled={labelled} faint={index > 0} />
                {index === 1 && <circle className="dr-line" cx={x + 120} cy={24} r={6} />}
                <path className="dr-faint" d={`M${x + 133} ${20}l8 8m0 -8l-8 8`} />
              </g>
            );
          })}
          <Button x={930} y={9} w={120} text="+ Take next" labelled={labelled} />
          <rect className="dr-faint" x={1058} y={14} width={50} height={20} rx={10} />
          <line className="dr-line dr-divider" x1={64} y1={48} x2={1120} y2={48} />
        </g>
      )}

      {shows("chat") && (
        <g data-part="chat" data-lit={keeps("chat")}>
          <rect className={lit("chat")} {...xywh("chat")} />
          <circle className="dr-line" cx={98} cy={82} r={16} />
          <Label x={124} y={76} w={110} text="Mia Holloway" labelled={labelled} />
          <Line x={124} y={92} w={80} faint />
          <line className="dr-faint dr-divider" x1={64} y1={114} x2={520} y2={114} />
          {BUBBLES.map((bubble) => (
            <g key={bubble.y}>
              <rect
                className={bubble.system ? "dr-faint dr-dashed" : "dr-line"}
                x={bubble.x}
                y={bubble.y}
                width={bubble.w}
                height={bubble.h}
                rx={8}
              />
              {bubble.lines.map((width, index) => (
                <Line
                  key={index}
                  x={bubble.system ? bubble.x + (bubble.w - width) / 2 : bubble.x + 14}
                  y={bubble.y + 15 + index * 16}
                  w={width}
                  faint
                />
              ))}
            </g>
          ))}
          <rect className="dr-line" x={80} y={636} width={424} height={46} rx={8} />
          <Label x={96} y={659} w={120} text="Write a reply…" labelled={labelled} faint />
          <rect
            className="dr-line dr-solid-fill dr-ds"
            x={460}
            y={643}
            width={32}
            height={32}
            rx={6}
          />
          <line className="dr-line dr-divider" x1={520} y1={48} x2={520} y2={700} />
        </g>
      )}

      {shows("tabs") && (
        <g
          data-part="panel"
          data-lit={keeps("panel", "accounts", "compliance", "tasks", "timeline")}
        >
          <rect className={lit("panel")} {...xywh("tabs")} />
          {TABS.map((item) => {
            const slot = TAB_SLOTS[item.id];

            return (
              <g key={item.id} data-part={TAB_PARTS[item.id]}>
                <rect className="dr-region" x={slot.x} y={48} width={slot.w} height={44} />
                <Label
                  x={slot.x + 8}
                  y={72}
                  w={slot.w - 22}
                  text={item.label}
                  labelled={labelled}
                  faint={item.id !== tab}
                />
                {item.id === tab && (
                  <line
                    className="dr-line dr-thick dr-divider"
                    x1={slot.x}
                    y1={91}
                    x2={slot.x + slot.w}
                    y2={91}
                  />
                )}
              </g>
            );
          })}
          <line className="dr-line dr-divider" x1={520} y1={92} x2={1120} y2={92} />
        </g>
      )}

      {shows("widget") && (
        <g
          data-part={TAB_PARTS[tab]}
          data-lit={keeps(TAB_PARTS[tab])}
          key={tab}
          className="dr-widget"
        >
          <rect className={lit(TAB_PARTS[tab])} {...xywh("widget")} />
          <Widget labelled={labelled} />
        </g>
      )}
    </g>
  );
}

export function Foundation({ labelled, active }: { labelled: boolean; active: boolean }) {
  const { x, y, w, h } = FOUNDATION;

  return (
    <g data-part="platform" className="dr-foundation">
      <rect
        className={active ? "dr-region dr-lit" : "dr-region"}
        x={x}
        y={y}
        width={w}
        height={h}
      />
      <rect className="dr-line dr-hatch" x={x} y={y} width={w} height={h} />
      {labelled && (
        <text className="dr-text dr-small dr-on-hatch" x={x + 12} y={y + 12.5}>
          @ws/utils · api clients · auth · permissions · forms · analytics · errors · hotkeys
        </text>
      )}
    </g>
  );
}
