import type { CSSProperties } from "react";
import { Stamp } from "@/lab/shared/stamps/stamp";
import { INKS } from "../../album/shared/colours";
import type { Ink, StampSection } from "./stamp-sections";
import "./objects.css";

const LIGHT_TEXT: Ink[] = ["ink", "blue", "red", "green"];

type PhotoStampProps = {
  section: StampSection;
  width: number;
  ink?: Ink;
  className?: string;
  style?: CSSProperties;
};

export function PhotoStamp({
  section,
  width,
  ink = section.ink,
  className,
  style,
}: PhotoStampProps) {
  const height = Math.round(width * 1.25);

  return (
    <Stamp
      className={`photo-stamp ${className ?? ""}`}
      style={style}
      width={width}
      height={height}
      paper={INKS[ink]}
      edge={ink === "paper" ? "#d4d3cd" : "none"}
      inset={Math.round(width * 0.085)}
    >
      <div
        className="photo-stamp__face"
        data-ink={ink}
        style={{
          color: LIGHT_TEXT.includes(ink) ? "#ffffff" : "#141414",
          fontSize: Math.max(7, width / 15),
        }}
      >
        <div className="photo-stamp__row">
          <span>{section.title}</span>
          <span>{section.number}</span>
        </div>
        <div className="photo-stamp__photo">
          <img src={section.photo} alt="" draggable={false} />
        </div>
        <div className="photo-stamp__row">
          <span>Taya</span>
          <span>{section.micro}</span>
        </div>
      </div>
    </Stamp>
  );
}
