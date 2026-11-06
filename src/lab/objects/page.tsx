import type { ComponentType } from "react";
import { useExploration } from "../use-exploration";
import type { VersionProps } from "../version-props";
import { Accordion } from "./accordion/accordion";
import { Archive } from "./archive/archive";
import { Book } from "./book/book";
import { Cards } from "./cards/cards";
import { Folder } from "./folder/folder";
import { Glassine } from "./glassine/glassine";
import { Pack } from "./pack/pack";
import { Rally } from "./rally/rally";
import { Souvenir } from "./souvenir/souvenir";
import { Stickers } from "./stickers/stickers";
import { Tin } from "./tin/tin";
import { Wallet } from "./wallet/wallet";

const versions: Record<string, ComponentType<VersionProps>> = {
  book: Book,
  folder: Folder,
  stickers: Stickers,
  archive: Archive,
  pack: Pack,
  cards: Cards,
  glassine: Glassine,
  souvenir: Souvenir,
  wallet: Wallet,
  tin: Tin,
  accordion: Accordion,
  rally: Rally,
};

export default function ObjectsPage() {
  const { current, values, key } = useExploration("objects");
  const Version = versions[current] ?? Book;

  return <Version key={key} values={values} />;
}
