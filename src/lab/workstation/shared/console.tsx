import type { CSSProperties, PointerEvent, ReactNode, Ref } from "react";
import { Avatar, Badge, Button } from "./atoms";
import {
  CONVERSATION,
  OPEN_CUSTOMERS,
  RAIL,
  TABS,
  customer,
  type Message,
  type RailId,
  type TabId,
} from "./data";
import { Icon, type IconName } from "./icons";
import { REGIONS, rectStyle, type RegionId } from "./layout";
import type { PartId } from "./parts";
import {
  AccountsWidget,
  ComplianceWidget,
  HistoryWidget,
  ProfileWidget,
  TasksWidget,
} from "./widgets";

// What the console looked like in a given year, for Time-lapse. Everything is on by default (2026).
export type Flags = {
  history: boolean;
  ask: boolean;
  cases: boolean;
  // The customer search lived in a separate app before it was folded in
  searchInside: boolean;
  // Legacy controls before the React Aria rebuild
  modernControls: boolean;
};

export const ALL_FLAGS: Flags = {
  history: true,
  ask: true,
  cases: true,
  searchInside: true,
  modernControls: true,
};

const RAIL_ICONS: Record<RailId, IconName> = {
  chat: "chat",
  cases: "inbox",
  search: "search",
  ask: "sparkle",
  tools: "wrench",
};

const TAB_PARTS: Record<TabId, PartId> = {
  profile: "panel",
  accounts: "accounts",
  compliance: "compliance",
  tasks: "tasks",
  history: "timeline",
};

export type ConsoleProps = {
  tab?: TabId;
  onTab?: (tab: TabId) => void;
  // Lights one part and dims the rest
  highlight?: PartId | null;
  onPartHover?: (part: PartId | null) => void;
  onPartClick?: (part: PartId) => void;
  flags?: Partial<Flags>;
  // Draw only these regions (Exploded draws the console in layers)
  only?: RegionId[];
  messages?: Message[];
  typing?: boolean;
  composer?: ReactNode;
  widgets?: Partial<Record<TabId, ReactNode>>;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
};

function partFrom(event: PointerEvent) {
  const element = (event.target as HTMLElement).closest<HTMLElement>("[data-part]");

  return (element?.dataset.part as PartId | undefined) ?? null;
}

function defaultWidget(tab: TabId) {
  switch (tab) {
    case "profile":
      return <ProfileWidget />;
    case "accounts":
      return <AccountsWidget />;
    case "compliance":
      return <ComplianceWidget />;
    case "tasks":
      return <TasksWidget />;
    case "history":
      return <HistoryWidget />;
  }
}

export function Console({
  tab = "accounts",
  onTab,
  highlight = null,
  onPartHover,
  onPartClick,
  flags: flagOverrides,
  only,
  messages = CONVERSATION,
  typing,
  composer,
  widgets,
  className,
  style,
  ref,
}: ConsoleProps) {
  const flags = { ...ALL_FLAGS, ...flagOverrides };
  const shows = (region: RegionId) => !only || only.includes(region);
  const tabs = TABS.filter((item) => item.id !== "history" || flags.history);
  const activeTab = tabs.some((item) => item.id === tab) ? tab : "accounts";
  const widgetPart = TAB_PARTS[activeTab];
  const dims = highlight !== null && highlight !== "design-system" && highlight !== "platform";
  const lit = (part: PartId) => (highlight === part ? true : undefined);
  const rail = RAIL.filter(
    (item) =>
      (item.id !== "ask" || flags.ask) &&
      (item.id !== "cases" || flags.cases) &&
      (item.id !== "search" || flags.searchInside),
  );

  return (
    <div
      ref={ref}
      className={`wsk-console ${className ?? ""}`}
      data-highlight={highlight ?? undefined}
      data-dims={dims || undefined}
      data-legacy={!flags.modernControls || undefined}
      style={style}
      onPointerOver={onPartHover ? (event) => onPartHover(partFrom(event)) : undefined}
      onPointerLeave={onPartHover ? () => onPartHover(null) : undefined}
      onClick={
        onPartClick
          ? (event) => {
              const part = partFrom(event as unknown as PointerEvent);

              if (part) {
                onPartClick(part);
              }
            }
          : undefined
      }
    >
      {shows("rail") && (
        <nav
          className="wsk-region wsk-rail"
          data-part="rail"
          data-lit={lit("rail")}
          style={rectStyle(REGIONS.rail)}
        >
          <span className="wsk-rail__logo">ws</span>
          {rail.map((item) => (
            <span
              key={item.id}
              className="wsk-rail__item"
              data-active={item.id === "chat" || undefined}
              title={item.label}
            >
              <Icon name={RAIL_ICONS[item.id]} size={20} />
            </span>
          ))}
          {!flags.searchInside && (
            <span
              className="wsk-rail__item wsk-rail__external"
              title="Customer search, a separate app"
            >
              <Icon name="external" size={18} />
            </span>
          )}
          <span className="wsk-rail__me">
            <Avatar initials="TG" size={30} />
          </span>
        </nav>
      )}

      {shows("topbar") && (
        <header
          className="wsk-region wsk-topbar"
          data-part="shell"
          data-lit={lit("shell")}
          style={rectStyle(REGIONS.topbar)}
        >
          {OPEN_CUSTOMERS.map((item, index) => (
            <span key={item.id} className="wsk-topbar__tab" data-active={index === 0 || undefined}>
              {item.label}
              {item.unread > 0 && <span className="wsk-topbar__unread">{item.unread}</span>}
              <Icon name="close" size={12} />
            </span>
          ))}
          <span className="wsk-topbar__spacer" />
          <Button>
            <Icon name="plus" size={14} /> Take next <kbd>⌥N</kbd>
          </Button>
          <Badge tone="quiet">● Online</Badge>
        </header>
      )}

      {shows("chat") && (
        <section
          className="wsk-region wsk-chat"
          data-part="chat"
          data-lit={lit("chat")}
          style={rectStyle(REGIONS.chat)}
        >
          <header className="wsk-chat__head">
            <Avatar initials="MH" />
            <div className="wsk-grow">
              <strong>{customer.person}</strong>
              <span className="wsk-muted">{customer.company}</span>
            </div>
            <Badge tone="quiet">Pinned</Badge>
          </header>
          <ol className="wsk-chat__messages">
            {messages.map((message) => (
              <li key={message.id} className="wsk-message" data-from={message.from}>
                <span className="wsk-message__bubble">{message.text}</span>
                {message.from !== "system" && (
                  <span className="wsk-message__time">{message.time}</span>
                )}
              </li>
            ))}
            {typing && (
              <li className="wsk-message" data-from="customer">
                <span className="wsk-message__bubble wsk-typing">
                  <i />
                  <i />
                  <i />
                </span>
              </li>
            )}
          </ol>
          {composer ?? (
            <div className="wsk-composer">
              <span className="wsk-composer__input">Write a reply…</span>
              <span className="wsk-composer__send">
                <Icon name="send" size={16} />
              </span>
            </div>
          )}
        </section>
      )}

      {shows("tabs") && (
        <nav
          className="wsk-region wsk-tabs"
          data-part="panel"
          data-lit={lit("panel")}
          style={rectStyle(REGIONS.tabs)}
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className="wsk-tabs__tab"
              data-tab={item.id}
              data-active={item.id === activeTab || undefined}
              onClick={onTab ? () => onTab(item.id) : undefined}
              tabIndex={onTab ? undefined : -1}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}

      {shows("widget") && (
        <section
          className="wsk-region wsk-widget-slot"
          data-part={widgetPart}
          data-lit={lit(widgetPart)}
          style={rectStyle(REGIONS.widget)}
        >
          {widgets?.[activeTab] ?? defaultWidget(activeTab)}
        </section>
      )}
    </div>
  );
}
