import type { StopId } from "../stops";
import type { LonLat } from "./world";

export const COORDINATES: Record<StopId, LonLat> = {
  amursk: [136.9, 50.2],
  vladivostok: [131.9, 43.1],
  yekaterinburg: [60.6, 56.8],
  petersburg: [30.3, 59.9],
  krasnoyarsk: [92.9, 56],
  moscow: [37.6, 55.8],
  batumi: [41.6, 41.6],
  tbilisi: [44.8, 41.7],
  dubai: [55.3, 25.2],
};

export const TOUR: StopId[] = [
  "amursk",
  "vladivostok",
  "yekaterinburg",
  "petersburg",
  "krasnoyarsk",
  "vladivostok",
  "moscow",
  "batumi",
  "tbilisi",
  "dubai",
];
