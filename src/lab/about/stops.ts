export type StopId =
  | "amursk"
  | "vladivostok"
  | "yekaterinburg"
  | "petersburg"
  | "krasnoyarsk"
  | "moscow"
  | "batumi"
  | "tbilisi"
  | "dubai";

export type Stop = {
  city: string;
  region?: string;
  country: string;
  text?: string;
};

export const STOPS: Record<StopId, Stop> = {
  amursk: { city: "Amursk", region: "Far East", country: "Russia", text: "Born and raised" },
  vladivostok: {
    city: "Vladivostok",
    region: "Far East",
    country: "Russia",
    text: "Translation student, French and English",
  },
  yekaterinburg: {
    city: "Yekaterinburg",
    region: "Urals",
    country: "Russia",
    text: "Junior frontend engineer",
  },
  petersburg: { city: "St. Petersburg", region: "Northwest", country: "Russia" },
  krasnoyarsk: { city: "Krasnoyarsk", region: "Siberia", country: "Russia" },
  moscow: { city: "Moscow", country: "Russia" },
  batumi: {
    city: "Batumi",
    region: "Adjara",
    country: "Georgia",
    text: "Senior frontend engineer",
  },
  tbilisi: { city: "Tbilisi", country: "Georgia" },
  dubai: { city: "Dubai", country: "UAE", text: "Product engineer" },
};

export function areaOf(id: StopId) {
  const { region, country } = STOPS[id];

  return region ? `${region}, ${country}` : country;
}
