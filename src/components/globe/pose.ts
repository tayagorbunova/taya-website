import type { LonLat, Pose } from "./sphere";

const TILT = 32;

export function poseAt([lon]: LonLat): Pose {
  return { lon, lat: TILT };
}
