import type { CSSProperties } from "react";
import { contact, jobs, offHours, person, projects, skills } from "@/lab/shared/resume";
import { Postmark } from "@/lab/shared/stamps/postmark";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import "./quiet.css";

export function Quiet({ values }: VersionProps) {
  const style = {
    "--quiet-accent": values.accent,
    "--quiet-width": `${values.width}rem`,
    "--quiet-space": values.space,
  } as CSSProperties;

  return (
    <div className="quiet" data-align={values.align} style={style}>
      <header className="quiet__header">
        <Stamp width={84} height={104} notch={3.5} paper="#ffffff" edge="#dcdcd8" inset={9}>
          <div className="quiet__portrait">T</div>
        </Stamp>
        <div className="quiet__titles">
          <h1 className="quiet__name">{person.name}</h1>
          <p className="quiet__role">{person.role}</p>
        </div>
        <p className="quiet__status">
          <span className="quiet__dot" aria-hidden="true" />
          {person.status}
        </p>
      </header>

      <p className="quiet__intro">{person.intro}</p>

      <section className="quiet__section">
        <h2 className="quiet__label">Experience</h2>
        <ol className="quiet__jobs">
          {jobs.map((job) => (
            <li key={job.role} className="quiet__job">
              <Postmark
                className="quiet__postmark"
                label={job.to ? `until ${job.to}` : "to present"}
                middle={String(job.from)}
                size={56}
              />
              <div>
                <h3 className="quiet__item-title">{job.role}</h3>
                <p className="quiet__muted">{job.place}</p>
                <p className="quiet__summary">{job.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="quiet__section">
        <h2 className="quiet__label">Projects</h2>
        <ul className="quiet__projects">
          {projects.map((project) => (
            <li key={project.name} className="quiet__project">
              <Stamp width={44} height={54} notch={2.2} paper="#ffffff" edge="#d4d4d0" inset={6}>
                <span className="quiet__glyph">{project.name.charAt(0)}</span>
              </Stamp>
              <div>
                <h3 className="quiet__item-title">
                  {project.name} <span className="quiet__muted">{project.year}</span>
                </h3>
                <p className="quiet__summary">{project.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="quiet__section">
        <h2 className="quiet__label">Tools</h2>
        <p className="quiet__skills">{skills.join(" · ")}</p>
      </section>

      <section className="quiet__section">
        <h2 className="quiet__label">Off hours</h2>
        <ul className="quiet__off">
          {offHours.map((thing) => (
            <li key={thing.title}>
              <h3 className="quiet__item-title">{thing.title}</h3>
              <p className="quiet__muted">{thing.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="quiet__footer">
        <a className="quiet__email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <p className="quiet__links">
          {contact.links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
        <p className="quiet__small">Postage paid. Handled with care.</p>
      </footer>
    </div>
  );
}
