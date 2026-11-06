import { INKS } from "../../album/shared/colours";

export type SectionId = "about" | "experience" | "projects" | "off-hours" | "contact";

export type Ink = keyof typeof INKS;

export type StampSection = {
  id: SectionId;
  title: string;
  number: string;
  micro: string;
  photo: string;
  ink: Ink;
};

export const STAMP_SECTIONS: StampSection[] = [
  { id: "about", title: "About", number: "01", micro: "Frontend engineer", photo: "/photos/noir-flask.png", ink: "paper" },
  { id: "experience", title: "Experience", number: "02", micro: "2019–now", photo: "/photos/blue-column.png", ink: "ink" },
  { id: "projects", title: "Projects", number: "03", micro: "Scend and more", photo: "/photos/amber-square.png", ink: "yellow" },
  { id: "off-hours", title: "Off hours", number: "04", micro: "Not billable", photo: "/photos/rose-flask.png", ink: "paper" },
  { id: "contact", title: "Contact", number: "05", micro: "Write back", photo: "/photos/lavender-facet.png", ink: "blue" },
];
