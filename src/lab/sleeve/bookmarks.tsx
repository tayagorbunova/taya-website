import type { CSSProperties } from "react";
import { STAMPS } from "../shared/stamp";
import "./bookmarks.css";
import type { BookmarkColour } from "./palettes";

type BookmarksProps = {
  colours: BookmarkColour[];
  layer: "first page" | "under the page";
};

// About, Resume and Projects as paper bookmarks. About lies on the CV, the folder's first page; the others lie under it
export function Bookmarks({ colours, layer }: BookmarksProps) {
  const isInLayer = (index: number) => (index === 0) === (layer === "first page");

  return (
    <nav className="bookmarks" aria-label="Sections">
      {STAMPS.map(
        (item, index) =>
          isInLayer(index) && (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="bookmark"
              style={
                {
                  "--n": index,
                  "--fill": colours[index]!.fill,
                  "--ink": colours[index]!.ink,
                } as CSSProperties
              }
              onClick={(event) => event.preventDefault()}
            >
              <span className="bookmark__label">{item.label}</span>
            </a>
          ),
      )}
    </nav>
  );
}
