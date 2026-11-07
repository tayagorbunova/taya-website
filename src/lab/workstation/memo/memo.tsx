import { Fragment, useRef, useState } from "react";
import type { VersionProps } from "../../version-props";
import { Console } from "../shared/console";
import type { TabId } from "../shared/data";
import { SCENE } from "../shared/layout";
import { BACKSTAGE, OVERVIEW, VISIBLE_PARTS, findPart, type PartId } from "../shared/parts";
import { Fit, SketchPage } from "../shared/sketch";
import { useAnchors, type Anchor } from "../shared/use-anchors";
import "./memo.css";

const MEMO_W = 360;
const GAP = 56;
const BELOW_H = 300;
const LABELS_H = 96;

// Labels sit in two staggered rows above the console, in the same left-to-right order as their parts
function labelSlots(anchors: Partial<Record<PartId, Anchor>>) {
  const placed = VISIBLE_PARTS.filter((part) => anchors[part.id]).sort(
    (a, b) => anchors[a.id]!.x - anchors[b.id]!.x,
  );
  const step = (SCENE.width - 140) / Math.max(1, placed.length - 1);

  return Object.fromEntries(
    placed.map((part, index) => [part.id, { x: 70 + index * step, y: index % 2 ? -44 : -82 }]),
  ) as Partial<Record<PartId, Anchor>>;
}

export function Memo({ values }: VersionProps) {
  const look = String(values.look);
  const marks = String(values.marks);
  const side = String(values.side);
  const consoleRef = useRef<HTMLDivElement>(null);
  const anchors = useAnchors(consoleRef, look);
  const [pinned, setPinned] = useState<PartId | null>(null);
  const [hovered, setHovered] = useState<PartId | null>(null);
  const [chosenTab, setChosenTab] = useState<TabId>("accounts");
  const active = hovered ?? pinned;
  const activePart = active ? findPart(active) : null;
  const tab = activePart?.tab ?? chosenTab;
  const below = side === "below";
  const labelled = marks === "labels";
  const top = labelled ? LABELS_H : 20;
  const width = below ? SCENE.width : SCENE.width + GAP + MEMO_W;
  const height = (below ? SCENE.height + GAP + BELOW_H : SCENE.height + 20) + top;
  const slots = labelled ? labelSlots(anchors) : {};

  function choose(part: PartId) {
    setPinned((current) => (current === part ? null : part));
    const next = findPart(part);

    if (next.tab) {
      setChosenTab(next.tab);
    }
  }

  return (
    <SketchPage look={look} wobble={Number(values.wobble)} version="memo">
      <Fit width={width} height={height}>
        <div className="memo" data-side={side} style={{ paddingBlockStart: top }}>
          <div className="memo__board">
            <Console
              ref={consoleRef}
              tab={tab}
              onTab={(next) => {
                setChosenTab(next);
                setPinned(null);
              }}
              highlight={active}
              onPartHover={setHovered}
              onPartClick={choose}
            />
            {marks !== "hidden" && (
              <div className="memo__marks">
                {marks === "labels" && (
                  <svg className="memo__leaders" aria-hidden="true">
                    {VISIBLE_PARTS.map((part) => {
                      const anchor = anchors[part.id];
                      const slot = slots[part.id];

                      return anchor && slot ? (
                        <path
                          key={part.id}
                          d={`M${slot.x} ${slot.y + 12} C${slot.x} ${anchor.y - 30}, ${anchor.x} ${slot.y + 40}, ${anchor.x} ${anchor.y - 13}`}
                          data-active={active === part.id || undefined}
                        />
                      ) : null;
                    })}
                  </svg>
                )}
                {VISIBLE_PARTS.map((part, index) => {
                  const anchor = anchors[part.id];
                  const slot = slots[part.id];
                  const handlers = {
                    onPointerEnter: () => setHovered(part.id),
                    onPointerLeave: () => setHovered(null),
                    onClick: () => choose(part.id),
                  };

                  if (!anchor) {
                    return null;
                  }

                  return (
                    <Fragment key={part.id}>
                      <button
                        type="button"
                        className="memo__mark wsk-hand"
                        data-active={active === part.id || undefined}
                        style={{ left: anchor.x, top: anchor.y }}
                        aria-label={part.title}
                        {...handlers}
                      >
                        <span className="memo__mark-number">{index + 1}</span>
                      </button>
                      {slot && (
                        <button
                          type="button"
                          className="memo__mark-label wsk-hand"
                          data-active={active === part.id || undefined}
                          style={{ left: slot.x, top: slot.y }}
                          tabIndex={-1}
                          {...handlers}
                        >
                          {part.title}
                        </button>
                      )}
                    </Fragment>
                  );
                })}
              </div>
            )}
          </div>

          <aside
            className="memo__paper wsk-sketchy"
            style={below ? { height: BELOW_H } : { width: MEMO_W }}
          >
            <span className="memo__tape" aria-hidden="true" />
            {activePart ? (
              <div className="memo__part" key={activePart.id}>
                <p className="memo__eyebrow wsk-hand">
                  {VISIBLE_PARTS.indexOf(activePart) + 1 || "·"}. {activePart.pkg}
                </p>
                <h2 className="memo__title wsk-hand">{activePart.title}</h2>
                <p className="memo__summary">{activePart.summary}</p>
                {activePart.story.map((line) => (
                  <p key={line} className="memo__line">
                    {line}
                  </p>
                ))}
                <p className="memo__tags">
                  {activePart.tags.map((tag) => (
                    <span key={tag} className="wsk-tag">
                      {tag}
                    </span>
                  ))}
                </p>
                {pinned && (
                  <button
                    type="button"
                    className="memo__back wsk-hand"
                    onClick={() => setPinned(null)}
                  >
                    ← back to the overview
                  </button>
                )}
              </div>
            ) : (
              <div className="memo__part" key="overview">
                <p className="memo__eyebrow wsk-hand">{OVERVIEW.where}</p>
                <h2 className="memo__title wsk-hand">{OVERVIEW.title}</h2>
                {OVERVIEW.lines.map((line) => (
                  <p key={line} className="memo__line">
                    {line}
                  </p>
                ))}
                <ol className="memo__index">
                  {VISIBLE_PARTS.map((part, index) => (
                    <li key={part.id}>
                      <button
                        type="button"
                        onPointerEnter={() => setHovered(part.id)}
                        onPointerLeave={() => setHovered(null)}
                        onClick={() => choose(part.id)}
                      >
                        <span className="wsk-hand">{index + 1}</span> {part.title}
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="memo__backstage">
                  <p className="memo__eyebrow wsk-hand">Behind the scenes</p>
                  {BACKSTAGE.map((item) => (
                    <p key={item.id} className="memo__line">
                      <strong>{item.title}.</strong> {item.text}
                    </p>
                  ))}
                  <p className="memo__line">
                    <strong>{findPart("platform").title}.</strong> {findPart("platform").story[0]}
                  </p>
                </div>
                <p className="memo__small">{OVERVIEW.note}</p>
              </div>
            )}
          </aside>
        </div>
      </Fit>
    </SketchPage>
  );
}
