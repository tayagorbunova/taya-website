import { useEffect, useMemo, useRef, useState, type MouseEvent, type SubmitEvent } from "react";
import type { VersionProps } from "../../version-props";
import { Console } from "../shared/console";
import {
  CARDS,
  CHECKLIST,
  CONVERSATION,
  CUSTOMER_REPLIES,
  TASKS,
  TRANSACTIONS,
  type Message,
  type TabId,
} from "../shared/data";
import { Icon } from "../shared/icons";
import { SCENE } from "../shared/layout";
import { VISIBLE_PARTS, findPart, type PartId } from "../shared/parts";
import { Fit, SketchPage } from "../shared/sketch";
import { useAnchors } from "../shared/use-anchors";
import {
  AccountsWidget,
  ComplianceWidget,
  TasksWidget,
  type ChecklistItem,
} from "../shared/widgets";
import "./playable.css";

const HINT_H = 44;
const MAX_MESSAGES = 7;
const REVIEW_MS = 1200;
const TOAST_MS = 2600;
const NOTE_W = 264;
const NOTE_H = 230;
// The conversation in data.ts ends at 09:16
const CLOCK_START = 9 * 60 + 16;
const HELD_ROW = TRANSACTIONS.findIndex((row) => row.status);
const TOASTS = ["Queue's empty. Enjoy your coffee.", "Still empty. Maybe a biscuit too."];

// Timeouts that are cleared together, and on unmount
function useTimers() {
  const ids = useRef<number[]>([]);

  useEffect(() => {
    const current = ids;

    return () => current.current.forEach((id) => window.clearTimeout(id));
  }, []);

  return useMemo(
    () => ({
      after(ms: number, run: () => void) {
        ids.current.push(window.setTimeout(run, ms));
      },
      clear() {
        ids.current.forEach((id) => window.clearTimeout(id));
        ids.current = [];
      },
    }),
    [],
  );
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Playable({ values }: VersionProps) {
  const look = String(values.look);
  const notes = String(values.notes);
  const pace = Number(values.pace);
  const consoleRef = useRef<HTMLDivElement>(null);
  const anchors = useAnchors(consoleRef, look);
  const [tab, setTab] = useState<TabId>("accounts");
  const [messages, setMessages] = useState<Message[]>(CONVERSATION);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [cards, setCards] = useState(CARDS);
  const [heldConfirmed, setHeldConfirmed] = useState(false);
  const [items, setItems] = useState<ChecklistItem[]>(CHECKLIST);
  const [tasks, setTasks] = useState(TASKS);
  const [openPin, setOpenPin] = useState<PartId | null>(null);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const clock = useRef(CLOCK_START);
  const nextId = useRef(0);
  const replyCount = useRef(0);
  const toastCount = useRef(0);
  const replies = useTimers();
  const reviews = useTimers();
  const toasts = useTimers();
  const running = items.some((item) => item.busy);

  useEffect(() => {
    if (!openPin) {
      return;
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPin(null);
      }
    }

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [openPin]);

  function addMessage(from: Message["from"], text: string) {
    clock.current += 1;
    const time = `${pad(Math.floor(clock.current / 60))}:${pad(clock.current % 60)}`;
    const message: Message = { id: `play-${nextId.current++}`, from, text, time };

    setMessages((list) => [...list, message].slice(-MAX_MESSAGES));
  }

  // One reply per burst: a new message restarts the wait
  function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();

    if (!text) {
      return;
    }

    setDraft("");
    addMessage("agent", text);
    replies.clear();
    setTyping(false);
    const pause = Math.min(500, pace / 2);

    replies.after(pause, () => setTyping(true));
    replies.after(pause + pace, () => {
      setTyping(false);
      addMessage("customer", CUSTOMER_REPLIES[replyCount.current++ % CUSTOMER_REPLIES.length]!);
    });
  }

  function toggleCard(id: string) {
    const card = cards.find((item) => item.id === id);

    if (!card) {
      return;
    }

    setCards((list) =>
      list.map((item) => (item.id === id ? { ...item, frozen: !item.frozen } : item)),
    );
    addMessage("system", `Card ··${card.last4} ${card.frozen ? "unfrozen" : "frozen"} by you`);
  }

  function reviewNext() {
    const next = items.find((item) => !item.done);

    if (!next || running) {
      return;
    }

    setItems((list) => list.map((item) => (item.id === next.id ? { ...item, busy: true } : item)));
    reviews.after(REVIEW_MS, () =>
      setItems((list) =>
        list.map((item) => (item.id === next.id ? { ...item, busy: false, done: true } : item)),
      ),
    );
  }

  function toggleTask(id: string) {
    setTasks((list) => list.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  function showToast() {
    toasts.clear();
    setToast({ id: toastCount.current, text: TOASTS[toastCount.current++ % TOASTS.length]! });
    toasts.after(TOAST_MS, () => setToast(null));
  }

  // The console's Take next button and transaction rows have no handlers of their own, so clicks are caught here
  function onBoardClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;

    if (!target.closest(".play__pin, .play__note")) {
      setOpenPin(null);
    }

    if (target.closest(".wsk-topbar .wsk-button")) {
      showToast();
      return;
    }

    const row = target.closest(".wsk-accounts .wsk-table__row");

    if (row && !heldConfirmed && row.parentElement?.children[HELD_ROW] === row) {
      setHeldConfirmed(true);
      addMessage("system", `Payment to ${TRANSACTIONS[HELD_ROW]!.name} confirmed by you`);
    }
  }

  function choosePin(part: PartId) {
    setOpenPin((current) => (current === part ? null : part));
    const next = findPart(part);

    if (next.tab) {
      setTab(next.tab);
    }
  }

  const openPart = openPin ? findPart(openPin) : null;
  const openAnchor = openPin ? anchors[openPin] : undefined;

  return (
    <SketchPage look={look} wobble={Number(values.wobble)} version="playable">
      <Fit width={SCENE.width} height={SCENE.height + HINT_H}>
        <div className="play">
          <p className="play__hint wsk-hand" style={{ height: HINT_H }}>
            Try it: send a message, freeze a card, run a review
            <svg className="play__hint-arrow" viewBox="0 0 40 30" aria-hidden="true">
              <path d="M2 4c14 0 26 6 30 20M25 19l7 6 3-9" />
            </svg>
          </p>

          <div
            className="play__board"
            data-held={heldConfirmed ? "done" : "pending"}
            onClick={onBoardClick}
          >
            <Console
              ref={consoleRef}
              tab={tab}
              onTab={setTab}
              messages={messages}
              typing={typing}
              composer={
                <form className="wsk-composer" onSubmit={send}>
                  <input
                    className="wsk-composer__input"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Write a reply…"
                    aria-label="Reply to the customer"
                    maxLength={120}
                  />
                  <button type="submit" className="wsk-composer__send" aria-label="Send">
                    <Icon name="send" size={16} />
                  </button>
                </form>
              }
              widgets={{
                accounts: (
                  <AccountsWidget
                    cards={cards}
                    onToggleCard={toggleCard}
                    heldConfirmed={heldConfirmed}
                  />
                ),
                compliance: <ComplianceWidget items={items} onRun={reviewNext} running={running} />,
                tasks: <TasksWidget tasks={tasks} onToggleTask={toggleTask} />,
              }}
            />

            {toast && (
              <p key={toast.id} className="play__toast wsk-hand" role="status">
                {toast.text}
              </p>
            )}

            {notes === "pins" && (
              <div className="play__pins">
                {VISIBLE_PARTS.map((part, index) => {
                  const anchor = anchors[part.id];

                  if (!anchor) {
                    return null;
                  }

                  return (
                    <button
                      key={part.id}
                      type="button"
                      className="play__pin wsk-hand"
                      data-open={openPin === part.id || undefined}
                      style={{ left: anchor.x, top: anchor.y }}
                      onClick={() => choosePin(part.id)}
                      aria-label={`Note: ${part.title}`}
                      aria-expanded={openPin === part.id}
                    >
                      {index + 1}
                    </button>
                  );
                })}

                {openPart && openAnchor && (
                  <aside
                    key={openPart.id}
                    className="play__note"
                    style={{
                      width: NOTE_W,
                      left:
                        openAnchor.x + 18 + NOTE_W > SCENE.width
                          ? openAnchor.x - 18 - NOTE_W
                          : openAnchor.x + 18,
                      top: Math.max(8, Math.min(openAnchor.y - 14, SCENE.height - NOTE_H)),
                    }}
                  >
                    <button
                      type="button"
                      className="play__close"
                      onClick={() => setOpenPin(null)}
                      aria-label="Close note"
                    >
                      <Icon name="close" size={14} />
                    </button>
                    <p className="play__eyebrow wsk-hand">
                      {VISIBLE_PARTS.indexOf(openPart) + 1}. {openPart.pkg}
                    </p>
                    <h2 className="play__title wsk-hand">{openPart.title}</h2>
                    <p className="play__summary">{openPart.summary}</p>
                    <p className="play__line">{openPart.story[0]}</p>
                  </aside>
                )}
              </div>
            )}
          </div>
        </div>
      </Fit>
    </SketchPage>
  );
}
