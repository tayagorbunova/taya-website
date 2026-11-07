import { formatPeriod, jobs, offHours, projects } from "@/lab/shared/resume";

export type CollectionItem = {
  id: string;
  number: number;
  value: string;
  title: string;
  place: string;
  period: string;
  year: string;
  detail: string;
};

export type CollectionSection = {
  id: string;
  title: string;
  span: string;
  items: CollectionItem[];
};

const OFF_HOURS_GLYPHS = ["✦", "◐", "∞"];

const jobItems: CollectionItem[] = jobs.map((job, index) => ({
  id: job.role,
  number: index + 1,
  value: String(job.from).slice(2),
  title: job.role,
  place: job.place,
  period: formatPeriod(job),
  year: String(job.from),
  detail: job.summary,
}));

const projectItems: CollectionItem[] = projects.map((project, index) => ({
  id: project.name,
  number: jobItems.length + index + 1,
  value: project.name.charAt(0),
  title: project.name,
  place: project.tags.join(" / "),
  period: String(project.year),
  year: String(project.year),
  detail: project.summary,
}));

const offHoursItems: CollectionItem[] = offHours.map((thing, index) => ({
  id: thing.title,
  number: jobItems.length + projectItems.length + index + 1,
  value: OFF_HOURS_GLYPHS[index] ?? "•",
  title: thing.title,
  place: "Off hours",
  period: "Ongoing",
  year: "—",
  detail: thing.note,
}));

export const sections: CollectionSection[] = [
  { id: "experience", title: "Experience", span: "2019–now", items: jobItems },
  { id: "projects", title: "Projects", span: "2026", items: projectItems },
  { id: "off-hours", title: "Off hours", span: "Ongoing", items: offHoursItems },
];
