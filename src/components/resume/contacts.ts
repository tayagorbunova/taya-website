import { PROFILES } from "@/data/profiles";

const EMAIL_ICON =
  "M2.2 3.2h11.6a1 1 0 0 1 1 1v7.6a1 1 0 0 1-1 1H2.2a1 1 0 0 1-1-1V4.2a1 1 0 0 1 1-1ZM1.6 4.3 8 9l6.4-4.7";

export function contactsOf(email: string) {
  return [
    {
      label: "Email",
      href: `mailto:${email}`,
      target: undefined,
      viewBox: "0 0 16 16",
      icon: EMAIL_ICON,
      kind: "line" as const,
    },
    ...PROFILES.map((profile) => ({ ...profile, target: "_blank", kind: "solid" as const })),
  ];
}
