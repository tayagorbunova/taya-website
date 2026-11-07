import { useEffect, type ReactNode } from "react";
import {
  contact,
  formatPeriod,
  jobs,
  offHours,
  person,
  projects,
  skills,
} from "@/lab/shared/resume";
import { STAMP_SECTIONS, type SectionId } from "./stamp-sections";
import "./objects.css";

function SectionContent({ id }: { id: SectionId }) {
  const content: Record<SectionId, ReactNode> = {
    about: (
      <>
        <p className="obj-panel__lead">{person.intro}</p>
        <p className="obj-panel__muted">{person.status}</p>
        <p className="obj-panel__tags">{skills.join(" · ")}</p>
      </>
    ),
    experience: (
      <ol className="obj-panel__list">
        {jobs.map((job) => (
          <li key={job.role}>
            <span className="obj-panel__muted">{formatPeriod(job)}</span>
            <strong>{job.role}</strong>
            <span className="obj-panel__muted">{job.place}</span>
            <p>{job.summary}</p>
          </li>
        ))}
      </ol>
    ),
    projects: (
      <ul className="obj-panel__list">
        {projects.map((project) => (
          <li key={project.name}>
            <span className="obj-panel__muted">{project.year}</span>
            <strong>{project.name}</strong>
            <p>{project.summary}</p>
            <span className="obj-panel__muted">{project.tags.join(" / ")}</span>
          </li>
        ))}
      </ul>
    ),
    "off-hours": (
      <ul className="obj-panel__list">
        {offHours.map((thing) => (
          <li key={thing.title}>
            <strong>{thing.title}</strong>
            <p className="obj-panel__muted">{thing.note}</p>
          </li>
        ))}
      </ul>
    ),
    contact: (
      <>
        <a className="obj-panel__email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <p className="obj-panel__tags">
          {contact.links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </>
    ),
  };

  return <>{content[id]}</>;
}

type SectionPanelProps = {
  id: SectionId | null;
  onClose: () => void;
};

export function SectionPanel({ id, onClose }: SectionPanelProps) {
  const section = STAMP_SECTIONS.find((candidate) => candidate.id === id);

  useEffect(() => {
    if (id === null) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [id, onClose]);

  if (!section) {
    return null;
  }

  return (
    <div className="obj-panel" role="presentation" onClick={onClose}>
      <section
        className="obj-panel__sheet"
        role="dialog"
        aria-modal="true"
        aria-label={section.title}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="obj-panel__head">
          <span className="obj-panel__number">{section.number}</span>
          <h2>{section.title}</h2>
          <button type="button" autoFocus onClick={onClose}>
            Close
          </button>
        </header>
        <SectionContent id={section.id} />
      </section>
    </div>
  );
}

export function ObjectsFooter() {
  return (
    <footer className="obj-footer">
      <span className="obj-footer__name">{person.name}</span>
      <span className="obj-footer__links">
        {contact.links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </span>
    </footer>
  );
}
