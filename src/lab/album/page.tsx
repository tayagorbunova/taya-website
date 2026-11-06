import type { ComponentType } from "react";
import { useExploration } from "../use-exploration";
import type { VersionProps } from "../version-props";
import { Catalogue } from "./catalogue/catalogue";
import { Covers } from "./covers/covers";
import { Postcards } from "./postcards/postcards";
import { Printed } from "./printed/printed";
import { Sheet } from "./sheet/sheet";
import { Stockbook } from "./stockbook/stockbook";

const versions: Record<string, ComponentType<VersionProps>> = {
  stockbook: Stockbook,
  covers: Covers,
  postcards: Postcards,
  printed: Printed,
  sheet: Sheet,
  catalogue: Catalogue,
};

export default function AlbumPage() {
  const { current, values, key } = useExploration("album");
  const Version = versions[current] ?? Stockbook;

  return <Version key={key} values={values} />;
}
