import { Avatar, Badge, Button, Checkbox, Field, Scribble, Toggle } from "./atoms";
import {
  CARDS,
  CHECKLIST,
  TASKS,
  TIMELINE,
  TRANSACTIONS,
  balance,
  customer,
  type TimelineKind,
} from "./data";
import { Icon, type IconName } from "./icons";

export function ProfileWidget() {
  return (
    <div className="wsk-widget wsk-profile">
      <header className="wsk-widget__head">
        <div>
          <h3 className="wsk-widget__title">{customer.company}</h3>
          <Scribble width={180} />
        </div>
        <div className="wsk-row">
          <Badge>{customer.plan}</Badge>
          <Badge tone="quiet">{customer.market}</Badge>
        </div>
      </header>
      <div className="wsk-grid-2">
        <Field label="Contact">{customer.person}</Field>
        <Field label="Role">{customer.role}</Field>
        <Field label="Customer since">{customer.since}</Field>
        <Field label="Company no.">
          <Scribble width={90} />
        </Field>
        <Field label="Registered address">
          <Scribble width={160} />
        </Field>
        <Field label="Industry">Bakery wholesale</Field>
      </div>
      <h4 className="wsk-widget__sub">People</h4>
      <ul className="wsk-list">
        {[
          ["MH", customer.person, "Director"],
          ["TB", "Theo Brandt", "Cardholder"],
        ].map(([initials, name, role]) => (
          <li key={name} className="wsk-list__row">
            <Avatar initials={initials!} size={28} />
            <span className="wsk-grow">{name}</span>
            <Badge tone="quiet">{role}</Badge>
          </li>
        ))}
      </ul>
      <div className="wsk-row wsk-push-end">
        <Button>Edit details</Button>
        <Button primary>Call customer</Button>
      </div>
    </div>
  );
}

export type CardState = (typeof CARDS)[number];

export function AccountsWidget({
  cards = CARDS,
  onToggleCard,
  heldConfirmed,
}: {
  cards?: CardState[];
  onToggleCard?: (id: string) => void;
  heldConfirmed?: boolean;
}) {
  return (
    <div className="wsk-widget wsk-accounts">
      <div className="wsk-accounts__top">
        <div className="wsk-balance">
          <span className="wsk-field__label">Main account</span>
          <strong>{balance}</strong>
          <Scribble width={120} />
        </div>
        <div className="wsk-cards">
          {cards.map((card) => (
            <div key={card.id} className="wsk-card" data-frozen={card.frozen || undefined}>
              <span className="wsk-card__chip" />
              <span className="wsk-card__number">•••• {card.last4}</span>
              <span className="wsk-card__holder">{card.holder}</span>
              <span className="wsk-card__freeze">
                {card.frozen ? "Frozen" : "Active"}
                <Toggle
                  on={!card.frozen}
                  onClick={onToggleCard ? () => onToggleCard(card.id) : undefined}
                />
              </span>
            </div>
          ))}
        </div>
      </div>
      <h4 className="wsk-widget__sub">Transactions</h4>
      <ul className="wsk-table">
        {TRANSACTIONS.map((row) => {
          const status = row.status && heldConfirmed ? "confirmed" : row.status;

          return (
            <li key={row.id} className="wsk-table__row">
              <span className="wsk-table__icon">
                <Icon name={row.detail.startsWith("Card") ? "card" : "payment"} size={16} />
              </span>
              <span className="wsk-grow">
                {row.name}
                <small>{row.detail}</small>
              </span>
              {status && <Badge tone={status === "on hold" ? "accent" : "quiet"}>{status}</Badge>}
              <span className="wsk-table__amount">{row.amount}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export type ChecklistItem = { id: string; label: string; done: boolean; busy?: boolean };

function reviewStatus(item: ChecklistItem) {
  if (item.busy) {
    return "checking…";
  }

  if (item.done) {
    return "confirmed";
  }

  return "to review";
}

export function ComplianceWidget({
  items = CHECKLIST,
  onRun,
  running,
}: {
  items?: ChecklistItem[];
  onRun?: () => void;
  running?: boolean;
}) {
  const done = items.filter((item) => item.done).length;

  return (
    <div className="wsk-widget wsk-compliance">
      <header className="wsk-widget__head">
        <div>
          <h3 className="wsk-widget__title">Business review</h3>
          <span className="wsk-muted">
            {done} of {items.length} sections confirmed
          </span>
        </div>
        <Badge tone={done === items.length ? "quiet" : "accent"}>
          {done === items.length ? "Complete" : "In progress"}
        </Badge>
      </header>
      <div className="wsk-progress" aria-hidden="true">
        <span style={{ width: `${(done / items.length) * 100}%` }} />
      </div>
      <ul className="wsk-list">
        {items.map((item) => (
          <li
            key={item.id}
            className="wsk-list__row wsk-check-row"
            data-busy={item.busy || undefined}
          >
            <Checkbox checked={item.done} busy={item.busy} />
            <span className="wsk-grow">{item.label}</span>
            <Scribble width={item.done ? 110 : 70} />
            <span className="wsk-muted">{reviewStatus(item)}</span>
          </li>
        ))}
      </ul>
      <div className="wsk-row wsk-push-end">
        <Button>Request document</Button>
        <Button primary onClick={onRun} disabled={running}>
          {running ? "Reviewing…" : "Review next section"}
        </Button>
      </div>
    </div>
  );
}

export type TaskState = (typeof TASKS)[number];

export function TasksWidget({
  tasks = TASKS,
  onToggleTask,
}: {
  tasks?: TaskState[];
  onToggleTask?: (id: string) => void;
}) {
  return (
    <div className="wsk-widget wsk-tasks">
      <header className="wsk-widget__head">
        <h3 className="wsk-widget__title">Tasks</h3>
        <Button>
          <Icon name="plus" size={14} /> New task
        </Button>
      </header>
      <ul className="wsk-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="wsk-list__row wsk-task"
            data-done={task.done || undefined}
            onClick={onToggleTask ? () => onToggleTask(task.id) : undefined}
          >
            <Checkbox checked={task.done} />
            <span className="wsk-grow">
              {task.title}
              <Scribble width={140} />
            </span>
            <Badge tone={task.due === "Today" ? "accent" : "quiet"}>{task.due}</Badge>
          </li>
        ))}
      </ul>
      <h4 className="wsk-widget__sub">Dispute form</h4>
      <div className="wsk-grid-2">
        <Field label="Transaction">
          <Scribble width={120} />
        </Field>
        <Field label="Reason">
          <Scribble width={90} />
        </Field>
        <Field label="Evidence">
          <Scribble width={150} />
        </Field>
        <Field label="Assigned to">You</Field>
      </div>
    </div>
  );
}

const TIMELINE_ICONS: Record<TimelineKind, IconName> = {
  chat: "chat",
  payment: "payment",
  document: "document",
  receipt: "receipt",
  check: "check",
  note: "note",
};

export function HistoryWidget() {
  return (
    <div className="wsk-widget wsk-history">
      <header className="wsk-widget__head">
        <h3 className="wsk-widget__title">Case timeline</h3>
        <div className="wsk-row">
          <Badge>All</Badge>
          <Badge tone="quiet">Chat</Badge>
          <Badge tone="quiet">Documents</Badge>
          <Badge tone="quiet">Checks</Badge>
        </div>
      </header>
      <ol className="wsk-timeline">
        {TIMELINE.map((event) => (
          <li key={event.id} className="wsk-timeline__item">
            <span className="wsk-timeline__dot">
              <Icon name={TIMELINE_ICONS[event.kind]} size={15} />
            </span>
            <span className="wsk-grow">
              {event.title}
              <Scribble width={event.kind === "chat" ? 200 : 130} />
            </span>
            <span className="wsk-muted">{event.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
