import type { CSSProperties } from "react";
import {
  contact,
  formatPeriod,
  jobs,
  offHours,
  person,
  projects,
  skills,
} from "@/lab/shared/resume";
import { RubberStamp } from "@/lab/shared/stamps/rubber-stamp";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import "./paperwork.css";

const ROUTING = [
  { name: "Talent team", dept: "People", date: "03.24", isDone: true },
  { name: "Hiring manager", dept: "Engineering", date: "04.24", isDone: true },
  { name: "You", dept: "Wherever you are", date: "Today", isDone: false },
];

export function Paperwork({ values }: VersionProps) {
  const tilt = Number(values.tilt);
  const style = {
    "--pw-ink": values.ink,
    "--pw-tilt": `${tilt}deg`,
  } as CSSProperties;

  return (
    <div className="paperwork" data-paper={values.paper} style={style}>
      <div className="paperwork__layout">
        <aside className="paperwork__badge-column">
          <article className="pw-badge">
            <div className="pw-badge__slot" aria-hidden="true" />
            <p className="pw-badge__band">Staff · Department of Interfaces</p>
            <Stamp width={112} height={136} notch={4.2} paper="#f2f1ed" inset={10}>
              <div className="pw-badge__portrait">T</div>
            </Stamp>
            <h1 className="pw-badge__name">{person.name}</h1>
            <p className="pw-badge__role">{person.role}</p>
            <dl className="pw-badge__meta">
              <div>
                <dt>No.</dt>
                <dd>0417</dd>
              </div>
              <div>
                <dt>Issued</dt>
                <dd>2019</dd>
              </div>
              <div>
                <dt>Access</dt>
                <dd>All floors</dd>
              </div>
            </dl>
            <div className="pw-badge__barcode" aria-hidden="true" />
          </article>
        </aside>

        <main className="paperwork__documents">
          <article className="pw-sheet pw-sheet--memo">
            <header className="pw-memo__head">
              <p className="pw-kicker">Memo</p>
              <dl className="pw-memo__fields">
                <dt>To</dt>
                <dd>Whoever is reading this</dd>
                <dt>From</dt>
                <dd>{person.name}</dd>
                <dt>Re</dt>
                <dd>Introduction</dd>
              </dl>
            </header>
            <p className="pw-memo__body">{person.intro}</p>
            <p className="pw-memo__body">{person.status}.</p>
          </article>

          <article className="pw-folder">
            <p className="pw-folder__tab">Personnel file · Experience</p>
            <div className="pw-sheet pw-folder__sheet">
              <RubberStamp className="pw-folder__stamp" colour="var(--pw-ink)" rotate={-8}>
                Approved
              </RubberStamp>
              <table className="pw-table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Role</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.role}>
                      <td className="pw-mono">{formatPeriod(job)}</td>
                      <td>
                        <strong>{job.role}</strong>
                        <span className="pw-muted">{job.place}</span>
                      </td>
                      <td>{job.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="pw-sheet">
            <p className="pw-kicker">Exhibit A · Things I built</p>
            <ol className="pw-projects">
              {projects.map((project, index) => (
                <li key={project.name}>
                  <span className="pw-mono pw-muted">A.{index + 1}</span>
                  <div>
                    <h3>
                      {project.name} <span className="pw-muted">{project.year}</span>
                    </h3>
                    <p>{project.summary}</p>
                    <p className="pw-mono pw-muted">{project.tags.join(" / ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>

          <div className="paperwork__pair">
            <article className="pw-sheet">
              <p className="pw-kicker">Form 27 · Certified in</p>
              <ul className="pw-checks">
                {skills.map((skill) => (
                  <li key={skill}>
                    <span className="pw-box" data-checked aria-hidden="true" />
                    {skill}
                  </li>
                ))}
                <li className="pw-muted">
                  <span className="pw-box" aria-hidden="true" />
                  Fixing the printer
                </li>
              </ul>
            </article>

            <article className="pw-sheet pw-sheet--off">
              <RubberStamp className="pw-off__stamp" colour="var(--pw-ink)" rotate={5}>
                Not work related
              </RubberStamp>
              <p className="pw-kicker">Off hours</p>
              <ul className="pw-off">
                {offHours.map((thing) => (
                  <li key={thing.title}>
                    <h3>{thing.title}</h3>
                    <p className="pw-muted">{thing.note}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="pw-envelope">
            <header className="pw-envelope__head">
              <p className="pw-kicker">Interoffice mail · Do not seal</p>
              <Stamp width={64} height={78} notch={2.8} paper="var(--pw-ink)" inset={7}>
                <div className="pw-envelope__postage">
                  <span>T</span>
                  <small>1st</small>
                </div>
              </Stamp>
            </header>
            <table className="pw-routing">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Dept.</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {ROUTING.map((row) => (
                  <tr key={row.name} data-done={row.isDone || undefined}>
                    <td>{row.name}</td>
                    <td>{row.dept}</td>
                    <td className="pw-mono">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="pw-envelope__send">
              Return to sender:{" "}
              <a href={`mailto:${contact.email}`} className="pw-envelope__email">
                {contact.email}
              </a>
            </p>
            <p className="pw-envelope__links">
              {contact.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </p>
          </article>
        </main>
      </div>
    </div>
  );
}
