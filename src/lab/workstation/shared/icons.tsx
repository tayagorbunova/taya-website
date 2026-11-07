export type IconName =
  | "chat"
  | "inbox"
  | "search"
  | "sparkle"
  | "wrench"
  | "document"
  | "receipt"
  | "check"
  | "note"
  | "payment"
  | "card"
  | "plus"
  | "close"
  | "send"
  | "external";

const PATHS: Record<IconName, string> = {
  chat: "M4 5h16v10H9l-5 4z",
  inbox: "M4 13l2-8h12l2 8v6H4zM4 13h5l1 2h4l1-2h5",
  search: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5L20 20",
  sparkle:
    "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z",
  wrench: "M14 4a5 5 0 0 0-4.6 6.9L4 16.3 7.7 20l5.4-5.4A5 5 0 0 0 20 10l-3 1-3-3 1-3z",
  document: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  check: "M5 12.5l4.5 4.5L19 7",
  note: "M5 4h14v11l-5 5H5zM14 20v-5h5",
  payment: "M4 12h14M13 6l6 6-6 6",
  card: "M3 6h18v12H3zM3 10h18",
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6L6 18",
  send: "M4 12l16-8-6 16-2-6z",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
};

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="wsk-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
