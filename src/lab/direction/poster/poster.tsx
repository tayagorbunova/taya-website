import type { CSSProperties, PropsWithChildren } from "react";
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
import "./poster.css";

const PALETTES: Record<string, [string, string, string, string]> = {
  primary: ["#e4321b", "#1d4fd6", "#f3c300", "#0e8a4c"],
  muted: ["#c0563d", "#4a6b9d", "#d6b03f", "#5c8a6b"],
  mono: ["#111111", "#111111", "#111111", "#111111"],
};

type SectionProps = PropsWithChildren<{
  index: number;
  title: string;
  colour: string;
}>;

function Section({ index, title, colour, children }: SectionProps) {
  const number = String(index).padStart(2, "0");

  return (
    <section className="poster__section">
      <div className="poster__marker">
        <Stamp width={104} height={128} notch={4} paper={colour} inset={9}>
          <div className="poster__stamp-face">
            <span className="poster__stamp-number">{number}</span>
            <span className="poster__stamp-word">Taya</span>
          </div>
        </Stamp>
      </div>
      <div className="poster__content">
        <h2 className="poster__title">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Poster({ values }: VersionProps) {
  const [red, blue, yellow, green] = PALETTES[String(values.palette)] ?? PALETTES.primary!;
  const style = {
    "--poster-name": `${values.name}vw`,
    "--poster-weight": values.weight,
    "--poster-contact": green,
  } as CSSProperties;

  return (
    <div className="poster" data-grid={values.grid} style={style}>
      <header className="poster__header">
        <h1 className="poster__name">{person.name}</h1>
        <div className="poster__lede">
          <p className="poster__role">{person.role}</p>
          <p className="poster__intro">{person.intro}</p>
        </div>
      </header>

      <Section index={1} title="Experience" colour={red}>
        <ol className="poster__rows">
          {jobs.map((job) => (
            <li key={job.role} className="poster__row">
              <span className="poster__year">{formatPeriod(job)}</span>
              <div>
                <h3 className="poster__item">{job.role}</h3>
                <p className="poster__muted">{job.place}</p>
                <p>{job.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section index={2} title="Projects" colour={blue}>
        <ul className="poster__rows">
          {projects.map((project) => (
            <li key={project.name} className="poster__project">
              <h3 className="poster__project-name">{project.name}</h3>
              <p>{project.summary}</p>
              <p className="poster__muted">
                {project.year} — {project.tags.join(", ")}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section index={3} title="Off hours" colour={yellow}>
        <ul className="poster__off">
          {offHours.map((thing) => (
            <li key={thing.title}>
              <h3 className="poster__item">{thing.title}</h3>
              <p className="poster__muted">{thing.note}</p>
            </li>
          ))}
        </ul>
        <p className="poster__skills">{skills.join(" / ")}</p>
      </Section>

      <Section index={4} title="Contact" colour={green}>
        <a className="poster__email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <p className="poster__links">
          {contact.links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </Section>
    </div>
  );
}
