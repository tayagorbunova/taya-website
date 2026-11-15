const EXPERTISE = [
  {
    area: "Frontend",
    skills: "React, TypeScript, JavaScript, MobX, Redux, Next.js, CSS",
  },
  {
    area: "Platforms",
    skills: "Design systems, React Aria, monorepos, micro-frontends, WebSockets",
  },
  {
    area: "Tooling",
    skills: "Vitest, Jest, Playwright, Storybook, Vite, GitHub Actions",
  },
];

const JOBS = [
  {
    title: "ANNA Money | Senior Frontend Engineer",
    period: "2022 - 2026",
    highlights: [
      "Led frontend technical direction and reviewed 700+ pull requests.",
      "Merged about 35 repositories into one monorepo of 40+ widgets.",
      "Rebuilt the shared design system on React Aria.",
    ],
  },
  {
    title: "Citymobil | Frontend Engineer",
    period: "2021 - 2022",
    highlights: ["Led a major refactor of the corporate-client app."],
  },
  {
    title: "Polytechnic Museum | Frontend Engineer",
    period: "2020 - 2021",
    highlights: ["Built interfaces for a public educational platform."],
  },
  {
    title: "Big Museum | Frontend Engineer",
    period: "2018 - 2020",
    highlights: ["Built a media platform and a SaaS product for museums."],
  },
];

// Condensed from the owner's CV so it reads as one complete page; only seen through the frost
export function Cv() {
  return (
    <div className="cv">
      <header className="cv__header">
        <p className="cv__name">Taya Gorbunova</p>
        <p className="cv__headline">PRODUCT ENGINEER | React, TypeScript</p>
        <p>Dubai, UAE | gorbunovataisia@gmail.com</p>
      </header>

      <section className="cv__section">
        <h2 className="cv__heading">Summary</h2>
        <p>
          Nearly nine years of React and TypeScript, most recently leading frontend direction at
          ANNA Money for a platform used by about 150 people.
        </p>
      </section>

      <section className="cv__section">
        <h2 className="cv__heading">Core expertise</h2>
        <dl className="cv__expertise">
          {EXPERTISE.map((row) => (
            <div key={row.area} className="cv__expertise-row">
              <dt>{row.area}</dt>
              <dd>{row.skills}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv__section">
        <h2 className="cv__heading">Experience</h2>
        {JOBS.map((job) => (
          <div key={job.title} className="cv__job">
            <p className="cv__job-title">
              <b>{job.title}</b>
              <span>{job.period}</span>
            </p>
            <ul className="cv__highlights">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="cv__section">
        <h2 className="cv__heading">Education</h2>
        <p className="cv__job-title">
          <span>Far Eastern Federal University | B.A. in Translation</span>
          <span>2013 - 2017</span>
        </p>
      </section>

      <section className="cv__section">
        <h2 className="cv__heading">Languages</h2>
        <p>English, Russian, French</p>
      </section>
    </div>
  );
}
