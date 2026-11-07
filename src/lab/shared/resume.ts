export type Job = {
  from: number;
  to: number | null;
  role: string;
  place: string;
  summary: string;
};

export type Project = {
  name: string;
  year: number;
  summary: string;
  tags: string[];
};

export type OffHoursThing = {
  title: string;
  note: string;
};

export const person = {
  name: "Taya",
  role: "Frontend engineer",
  intro:
    "I build calm, careful interfaces. React and TypeScript by day, small details, motion and accessibility by preference.",
  status: "Open to interesting frontend roles",
};

export const jobs: Job[] = [
  {
    from: 2023,
    to: null,
    role: "Senior frontend engineer",
    place: "A fintech company",
    summary: "Customer web apps and the design system behind them. Forms, accessibility, motion.",
  },
  {
    from: 2021,
    to: 2023,
    role: "Frontend engineer",
    place: "A product studio",
    summary: "Client products from first prototype to launch, mostly React and Next.js.",
  },
  {
    from: 2019,
    to: 2021,
    role: "Junior developer",
    place: "A digital agency",
    summary: "Marketing sites, a first React app and a great deal of CSS.",
  },
];

export const projects: Project[] = [
  {
    name: "Scend",
    year: 2026,
    summary:
      "A fragrance collection made of stamps: photograph a bottle, design its stamp, keep the set.",
    tags: ["Next.js", "NestJS", "Konva"],
  },
  {
    name: "This website",
    year: 2026,
    summary: "The page you are looking at, designed in the open one stamp at a time.",
    tags: ["React", "Vite"],
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "CSS",
  "Accessibility",
  "Motion",
  "Design systems",
  "NestJS",
];

export const offHours: OffHoursThing[] = [
  { title: "Stamps", note: "The paper kind. Mostly small, mostly typographic." },
  { title: "Fragrance", note: "A shelf that keeps growing. Scend started here." },
  { title: "Side projects", note: "Usually one more than is reasonable." },
];

export const contact = {
  email: "hello@example.com",
  links: [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "CV (PDF)", href: "#" },
  ],
};

export function formatPeriod(job: Pick<Job, "from" | "to">, now = "now") {
  return `${job.from}–${job.to ?? now}`;
}
