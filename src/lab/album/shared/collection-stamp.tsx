import type { CSSProperties } from "react";
import { Stamp } from "@/lab/shared/stamps/stamp";
import type { CollectionItem } from "./collection";
import type { StampColour } from "./colours";
import "./album.css";

type CollectionStampProps = {
  item: CollectionItem;
  colour: StampColour;
  width: number;
  showTitle?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function CollectionStamp({
  item,
  colour,
  width,
  showTitle = true,
  className,
  style,
}: CollectionStampProps) {
  const height = Math.round(width * 1.22);

  return (
    <Stamp
      className={className}
      style={style}
      width={width}
      height={height}
      paper={colour.paper}
      edge={colour.edge}
    >
      <div className="collection-stamp" style={{ color: colour.text, fontSize: width / 9 }}>
        <span className="collection-stamp__value">{item.value}</span>
        {showTitle && <span className="collection-stamp__title">{item.title}</span>}
        <span className="collection-stamp__country">Taya</span>
      </div>
    </Stamp>
  );
}
