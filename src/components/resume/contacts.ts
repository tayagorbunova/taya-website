import { EMAIL, PROFILES } from "@/data/profiles";

export const CONTACTS = [
  { ...EMAIL, target: undefined, kind: "line" as const },
  ...PROFILES.map((profile) => ({ ...profile, target: "_blank", kind: "solid" as const })),
];
