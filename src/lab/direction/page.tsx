import type { ComponentType } from "react";
import { useExploration } from "../use-exploration";
import { Album } from "./album/album";
import { Desk } from "./desk/desk";
import { Paperwork } from "./paperwork/paperwork";
import { Poster } from "./poster/poster";
import { Quiet } from "./quiet/quiet";
import type { VersionProps } from "../version-props";

const versions: Record<string, ComponentType<VersionProps>> = {
  quiet: Quiet,
  paperwork: Paperwork,
  album: Album,
  poster: Poster,
  desk: Desk,
};

export default function DirectionPage() {
  const { current, values, key } = useExploration("direction");
  const Version = versions[current] ?? Quiet;

  return <Version key={key} values={values} />;
}
