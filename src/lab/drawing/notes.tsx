import type { ReactNode } from "react";
import { OVERVIEW, findPart, type PartId } from "../workstation/shared/parts";

// The written parts of the sheet: key, revisions, general notes and title block

export const REVISIONS = [
  { rev: "A", year: "2022", text: "Console state architecture set up in MobX" },
  { rev: "B", year: "2023", text: "Chat app moved to TypeScript and MobX" },
  { rev: "C", year: "2024", text: "Design system rebuilt on React Aria" },
  { rev: "D", year: "2025", text: "About 35 repos merged into a monorepo, releases automated" },
  { rev: "E", year: "2026", text: "Technical direction, AI review standards" },
];

export const GENERAL_NOTES = [
  "Internal operations console used by about 150 people in support, compliance and payments.",
  "Real-time chat on the left, 40+ widgets on the right, all built on one shared design system.",
  "Frontend co-owned by T. Gorbunova, 2022 to 2026. 700+ pull requests reviewed.",
  "All names, figures and content shown are invented. The real console is internal.",
];

type KeyProps = {
  items: { id: PartId; number: number; title?: string }[];
  active: PartId | null;
  onHover: (part: PartId | null) => void;
  onPick: (part: PartId) => void;
};

export function Key({ items, active, onHover, onPick }: KeyProps) {
  return (
    <section className="dr-key">
      <h2 className="dr-caption">Key</h2>
      <ol>
        {items.map(({ id, number, title }) => {
          const part = findPart(id);
          const isActive = active === id;

          return (
            <li key={id} data-active={isActive || undefined}>
              <button
                type="button"
                onPointerEnter={() => onHover(id)}
                onPointerLeave={() => onHover(null)}
                onFocus={() => onHover(id)}
                onBlur={() => onHover(null)}
                onClick={() => onPick(id)}
              >
                <span className="dr-key__number">{number}</span>
                <span className="dr-key__title">{title ?? part.title}</span>
                <span className="dr-key__pkg">{part.pkg}</span>
              </button>
              {isActive && (
                <div className="dr-key__note">
                  <p className="dr-key__summary">{part.summary}</p>
                  {part.story.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="dr-key__tags">{part.tags.join(" · ")}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Revisions() {
  return (
    <table className="dr-table dr-revisions">
      <thead>
        <tr>
          <th>Rev</th>
          <th>Year</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {REVISIONS.map((row) => (
          <tr key={row.rev}>
            <td>{row.rev}</td>
            <td>{row.year}</td>
            <td>{row.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function GeneralNotes() {
  return (
    <section className="dr-general">
      <h2 className="dr-caption">General notes</h2>
      <ol>
        {GENERAL_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ol>
    </section>
  );
}

function Cell({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className="dr-title-block__cell" data-wide={wide || undefined}>
      <span>{label}</span>
      {children}
    </div>
  );
}

export function TitleBlock({ view }: { view: string }) {
  return (
    <div className="dr-title-block">
      <Cell label="Project" wide>
        <strong>{OVERVIEW.title}</strong>
      </Cell>
      <Cell label="Client">ANNA Money</Cell>
      <Cell label="Period">2022 to 2026</Cell>
      <Cell label="Drawn by">T. Gorbunova</Cell>
      <Cell label="View">{view}</Cell>
      <Cell label="Scale">Not to scale</Cell>
      <Cell label="Sheet">1 of 1</Cell>
    </div>
  );
}
