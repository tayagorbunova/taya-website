import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  contact,
  formatPeriod,
  jobs,
  offHours,
  person,
  projects,
  skills,
} from "@/lab/shared/resume";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import "./desk.css";

type ItemId = "note" | "badge" | "resume" | "envelope" | "stamps" | "projects";

type DeskItem = {
  id: ItemId;
  x: number;
  y: number;
  rot: number;
  opens: string | null;
};

type Drag = {
  id: ItemId;
  startX: number;
  startY: number;
  baseX: number;
  baseY: number;
  hasMoved: boolean;
};

const ITEMS: DeskItem[] = [
  { id: "note", x: 4, y: 7, rot: -0.7, opens: null },
  { id: "badge", x: 29, y: 4, rot: 0.6, opens: "About" },
  { id: "resume", x: 55, y: 3, rot: -0.3, opens: "Experience" },
  { id: "envelope", x: 5, y: 55, rot: 0.35, opens: "Contact" },
  { id: "stamps", x: 41, y: 58, rot: -0.9, opens: "Off hours" },
  { id: "projects", x: 67, y: 52, rot: 0.55, opens: "Projects" },
];

const DRAG_THRESHOLD = 4;

function ItemFace({ id }: { id: ItemId }) {
  switch (id) {
    case "note":
      return (
        <div className="desk-note">
          <span className="desk-note__tape" aria-hidden="true" />
          <p>
            Hi, I'm {person.name}.<br />
            {person.role}.
          </p>
          <p className="desk-note__hint">Pick anything up →</p>
        </div>
      );
    case "badge":
      return (
        <div className="desk-badge">
          <span className="desk-badge__slot" aria-hidden="true" />
          <span className="desk-badge__band">Staff</span>
          <Stamp width={72} height={88} notch={3} paper="#ecebe7" inset={7}>
            <span className="desk-badge__portrait">T</span>
          </Stamp>
          <strong>{person.name}</strong>
          <span>{person.role}</span>
          <span className="desk-badge__barcode" aria-hidden="true" />
        </div>
      );
    case "resume":
      return (
        <div className="desk-resume">
          <p className="desk-resume__title">Résumé</p>
          <p className="desk-resume__name">
            {person.name} · {person.role}
          </p>
          {jobs.map((job) => (
            <div key={job.role} className="desk-resume__row">
              <span>{formatPeriod(job)}</span>
              <span>{job.role}</span>
              <span className="desk-lines" aria-hidden="true" />
            </div>
          ))}
        </div>
      );
    case "envelope":
      return (
        <div className="desk-envelope">
          <span className="desk-envelope__flap" aria-hidden="true" />
          <Stamp
            className="desk-envelope__stamp"
            width={58}
            height={70}
            notch={2.6}
            paper="var(--desk-ink)"
            inset={6}
          >
            <span className="desk-envelope__postage">T</span>
          </Stamp>
          <p className="desk-envelope__to">
            To: {person.name}
            <br />
            <span>{contact.email}</span>
          </p>
        </div>
      );
    case "stamps":
      return (
        <div className="desk-sheet">
          {offHours.concat(offHours).map((thing, index) => (
            <Stamp
              key={`${thing.title}-${index}`}
              width={52}
              height={62}
              notch={2.4}
              paper={index === 1 ? "var(--desk-ink)" : ["#f4f4f2", "#d9d9d5", "#bdbdb8"][index % 3]}
              inset={6}
            >
              <span className="desk-sheet__glyph" data-ink={index === 1 || undefined}>
                {thing.title.charAt(0)}
              </span>
            </Stamp>
          ))}
          <p className="desk-sheet__label">Off hours · 6 stamps</p>
        </div>
      );
    case "projects":
      return (
        <div className="desk-folder">
          <span className="desk-folder__tab" aria-hidden="true" />
          <span className="desk-folder__label">
            Projects
            <small>{projects.length} inside</small>
          </span>
        </div>
      );
  }
}

function Opened({ title }: { title: string }) {
  const sections: Record<string, ReactNode> = {
    About: (
      <>
        <p className="desk-dialog__lead">{person.intro}</p>
        <p className="desk-dialog__muted">{person.status}</p>
        <p className="desk-dialog__tags">{skills.join(" · ")}</p>
      </>
    ),
    Experience: (
      <ol className="desk-dialog__list">
        {jobs.map((job) => (
          <li key={job.role}>
            <span className="desk-dialog__muted">{formatPeriod(job)}</span>
            <strong>{job.role}</strong>
            <span className="desk-dialog__muted">{job.place}</span>
            <p>{job.summary}</p>
          </li>
        ))}
      </ol>
    ),
    Projects: (
      <ul className="desk-dialog__list">
        {projects.map((project) => (
          <li key={project.name}>
            <strong>{project.name}</strong>
            <p>{project.summary}</p>
            <span className="desk-dialog__muted">{project.tags.join(" / ")}</span>
          </li>
        ))}
      </ul>
    ),
    "Off hours": (
      <ul className="desk-dialog__list">
        {offHours.map((thing) => (
          <li key={thing.title}>
            <strong>{thing.title}</strong>
            <p className="desk-dialog__muted">{thing.note}</p>
          </li>
        ))}
      </ul>
    ),
    Contact: (
      <>
        <a className="desk-dialog__email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <p className="desk-dialog__tags">
          {contact.links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </>
    ),
  };

  return <>{sections[title]}</>;
}

export function Desk({ values }: VersionProps) {
  const [offsets, setOffsets] = useState<Partial<Record<ItemId, { x: number; y: number }>>>({});
  const [order, setOrder] = useState<ItemId[]>(ITEMS.map((item) => item.id));
  const [opened, setOpened] = useState<string | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const style = {
    "--desk-surface": values.desk,
    "--desk-ink": values.accent,
    "--desk-scatter": `${values.scatter}deg`,
    "--desk-scale": values.scale,
  } as CSSProperties;

  useEffect(() => {
    if (opened === null) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpened(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [opened]);

  function handlePointerDown(item: DeskItem, event: PointerEvent<HTMLButtonElement>) {
    const offset = offsets[item.id] ?? { x: 0, y: 0 };

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: item.id,
      startX: event.clientX,
      startY: event.clientY,
      baseX: offset.x,
      baseY: offset.y,
      hasMoved: false,
    };
    setOrder((current) => [...current.filter((id) => id !== item.id), item.id]);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;

    if (!drag) {
      return;
    }

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (!drag.hasMoved && Math.hypot(dx, dy) < DRAG_THRESHOLD) {
      return;
    }

    drag.hasMoved = true;
    setOffsets((current) => ({
      ...current,
      [drag.id]: { x: drag.baseX + dx, y: drag.baseY + dy },
    }));
  }

  function handlePointerUp(item: DeskItem) {
    const drag = dragRef.current;

    dragRef.current = null;

    if (drag && !drag.hasMoved && item.opens) {
      setOpened(item.opens);
    }
  }

  return (
    <div className="desk" style={style}>
      <p className="desk__caption">The desk of {person.name} · drag things around, click to open</p>
      <div className="desk__stage">
        {ITEMS.map((item) => {
          const offset = offsets[item.id] ?? { x: 0, y: 0 };
          const itemStyle = {
            "--x": `${item.x}%`,
            "--y": `${item.y}%`,
            "--rot": item.rot,
            "--dx": `${offset.x}px`,
            "--dy": `${offset.y}px`,
            zIndex: order.indexOf(item.id) + 1,
          } as CSSProperties;

          return (
            <button
              key={item.id}
              type="button"
              className={`desk__item desk__item--${item.id}`}
              style={itemStyle}
              aria-label={item.opens ? `Open ${item.opens}` : undefined}
              onPointerDown={(event) => handlePointerDown(item, event)}
              onPointerMove={handlePointerMove}
              onPointerUp={() => handlePointerUp(item)}
            >
              <ItemFace id={item.id} />
            </button>
          );
        })}
      </div>

      {opened !== null && (
        <div className="desk-dialog" role="presentation" onClick={() => setOpened(null)}>
          <div
            className="desk-dialog__sheet"
            role="dialog"
            aria-modal="true"
            aria-label={opened}
            onClick={(event) => event.stopPropagation()}
          >
            <header className="desk-dialog__head">
              <h2>{opened}</h2>
              <button type="button" autoFocus onClick={() => setOpened(null)}>
                Put it back
              </button>
            </header>
            <Opened title={opened} />
          </div>
        </div>
      )}
    </div>
  );
}
