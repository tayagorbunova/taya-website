import type { ComponentType } from "react";
import { useExploration } from "../use-exploration";
import type { VersionProps } from "../version-props";
import { Exploded } from "./exploded/exploded";
import { Memo } from "./memo/memo";
import { Playable } from "./playable/playable";
import { Timelapse } from "./timelapse/timelapse";
import { Xray } from "./xray/xray";
import { Zoom } from "./zoom/zoom";

const VERSIONS: Record<string, ComponentType<VersionProps>> = {
  memo: Memo,
  playable: Playable,
  xray: Xray,
  exploded: Exploded,
  timelapse: Timelapse,
  zoom: Zoom,
};

export default function WorkstationPage() {
  const { current, values, key } = useExploration("workstation");
  const Version = VERSIONS[current] ?? Memo;

  return <Version key={key} values={values} />;
}
