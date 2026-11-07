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
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { VersionProps } from "../../version-props";
import "./album.css";

const PALETTES: Record<string, string[]> = {
  muted: [
    "#c9a43a",
    "#7f9d8b",
    "#b9684c",
    "#6d80a8",
    "#a97c9b",
    "#d3cab6",
    "#8e9a5b",
    "#c98a6b",
    "#5f8f96",
  ],
  bright: [
    "#ffcd3c",
    "#36c389",
    "#ff6a3d",
    "#4b7bff",
    "#ff8fc6",
    "#f1f1ef",
    "#b8e04a",
    "#ff9d2e",
    "#38c6d9",
  ],
  mono: [
    "#f1f1ef",
    "#d8d8d4",
    "#bfbfba",
    "#a7a7a2",
    "#e6e6e2",
    "#cdcdc8",
    "#b3b3ae",
    "#ebebe7",
    "#c4c4bf",
  ],
};

type AlbumStamp = {
  id: string;
  value: string;
  title: string;
  caption: string;
  detail: string;
};

type StripProps = {
  title: string;
  stamps: AlbumStamp[];
  colours: string[];
  offset: number;
  size: number;
};

function Strip({ title, stamps, colours, offset, size }: StripProps) {
  return (
    <section className="album__section">
      <h2 className="album__label">
        {title} <span>{stamps.length} items</span>
      </h2>
      <div className="album__strip">
        <ul className="album__stamps">
          {stamps.map((stamp, index) => (
            <li
              key={stamp.id}
              className="album__slot"
              data-tilt={index % 2 === 0 ? "left" : "right"}
            >
              <div className="album__mount">
                <Stamp
                  className="album__stamp"
                  width={size}
                  height={Math.round(size * 1.22)}
                  paper={colours[(offset + index) % colours.length]}
                >
                  <div className="album__face" style={{ fontSize: size / 9 }}>
                    <span className="album__value">{stamp.value}</span>
                    <span className="album__title">{stamp.title}</span>
                    <span className="album__country">Taya</span>
                  </div>
                </Stamp>
              </div>
              <p className="album__caption">
                <span>{stamp.caption}</span>
                {stamp.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Album({ values }: VersionProps) {
  const colours = PALETTES[String(values.palette)] ?? PALETTES.muted!;
  const size = Number(values.size);
  const style = {
    "--album-page": values.page,
    "--album-tilt": `${values.tilt}deg`,
  } as CSSProperties;

  const jobStamps = jobs.map((job, index) => ({
    id: job.role,
    value: String(job.from).slice(2),
    title: job.role,
    caption: `No. ${index + 1} · ${formatPeriod(job)}`,
    detail: job.place,
  }));
  const projectStamps = projects.map((project, index) => ({
    id: project.name,
    value: project.name.charAt(0),
    title: project.name,
    caption: `No. ${jobs.length + index + 1} · ${project.year}`,
    detail: project.tags.join(" / "),
  }));
  const offStamps = offHours.map((thing, index) => ({
    id: thing.title,
    value: ["✦", "◐", "∞"][index] ?? "•",
    title: thing.title,
    caption: `No. ${jobs.length + projects.length + index + 1}`,
    detail: thing.note,
  }));

  return (
    <div className="album" style={style}>
      <div className="album__page">
        <header className="album__header">
          <p className="album__kicker">The collection of</p>
          <h1 className="album__name">{person.name}</h1>
          <p className="album__role">
            {person.role} <span>· Volume I</span>
          </p>
          <p className="album__intro">{person.intro}</p>
          <p className="album__skills">{skills.join("  /  ")}</p>
        </header>

        <Strip title="Experience" stamps={jobStamps} colours={colours} offset={0} size={size} />
        <Strip title="Projects" stamps={projectStamps} colours={colours} offset={3} size={size} />
        <Strip title="Off hours" stamps={offStamps} colours={colours} offset={5} size={size} />

        <footer className="album__footer">
          <p className="album__kicker">Missing from the collection: a letter from you</p>
          <a className="album__email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <p className="album__links">
            {contact.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </p>
        </footer>
      </div>
    </div>
  );
}
