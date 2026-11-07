import { contact, formatPeriod, jobs, offHours, person, projects } from "@/lab/shared/resume";
import type { SectionId } from "./stamp-sections";

export function sectionSummary(id: SectionId): string[] {
  switch (id) {
    case "about":
      return [person.role, person.status];
    case "experience":
      return jobs.map((job) => `${formatPeriod(job)} · ${job.role}`);
    case "projects":
      return projects.map((project) => `${project.year} · ${project.name}`);
    case "off-hours":
      return offHours.map((thing) => thing.title);
    case "contact":
      return [contact.email, contact.links.map((link) => link.label).join(" · ")];
  }
}
