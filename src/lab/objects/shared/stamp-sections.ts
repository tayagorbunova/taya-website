import { INKS } from "../../album/shared/colours";
import noirFlask from "./photos/noir-flask.png";
import blueColumn from "./photos/blue-column.png";
import amberSquare from "./photos/amber-square.png";
import roseFlask from "./photos/rose-flask.png";
import lavenderFacet from "./photos/lavender-facet.png";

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
  {
    id: "about",
    title: "About",
    number: "01",
    micro: "Frontend engineer",
    photo: noirFlask.src,
    ink: "paper",
  },
  {
    id: "experience",
    title: "Experience",
    number: "02",
    micro: "2019–now",
    photo: blueColumn.src,
    ink: "ink",
  },
  {
    id: "projects",
    title: "Projects",
    number: "03",
    micro: "Scend and more",
    photo: amberSquare.src,
    ink: "yellow",
  },
  {
    id: "off-hours",
    title: "Off hours",
    number: "04",
    micro: "Not billable",
    photo: roseFlask.src,
    ink: "paper",
  },
  {
    id: "contact",
    title: "Contact",
    number: "05",
    micro: "Write back",
    photo: lavenderFacet.src,
    ink: "blue",
  },
];
