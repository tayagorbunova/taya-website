import type { TabId } from "./data";
import { REGIONS, type Rect } from "./layout";

export type PartId =
  | "shell"
  | "rail"
  | "chat"
  | "panel"
  | "accounts"
  | "compliance"
  | "tasks"
  | "timeline"
  | "design-system"
  | "platform";

export type Part = {
  id: PartId;
  title: string;
  // One line for someone skimming
  summary: string;
  // The longer story, one paragraph per entry
  story: string[];
  tags: string[];
  // Generic package name for the x-ray views; never the internal one
  pkg: string;
  // Where it sits on the scene, if it's visible there
  rect?: Rect;
  // The widget tab that shows it, if it lives in one
  tab?: TabId;
};

export const OVERVIEW = {
  title: "Workstation",
  where: "ANNA Money, 2022 to 2026",
  lines: [
    "The internal console about 150 people at a UK and Australian business-banking fintech spent their working day in: support, compliance and payments.",
    "A real-time chat on the left, 40+ widgets on the right, all built on one shared design system.",
    "I co-owned its frontend for four years and led its technical direction in the last one.",
  ],
  note: "This is a sketch. The real thing is internal, so every name and number on screen is made up.",
};

export const PARTS: Part[] = [
  {
    id: "shell",
    title: "Console shell",
    summary: "The host app that holds it all together.",
    story: [
      "One tab per open customer, hotkeys to take the next chat and jump between them, and widgets loaded only when they're needed.",
      "I set up its state architecture (MobX stores and services) in 2022, and it was still the backbone in 2026.",
    ],
    tags: ["React", "TypeScript", "MobX", "Vite"],
    pkg: "@ws/console",
    rect: REGIONS.topbar,
  },
  {
    id: "rail",
    title: "Navigation",
    summary: "One place for every tool.",
    story: [
      "A redesigned navigation, shared as one package and rolled out across the host apps.",
      "The customer search used to be a separate app. I folded it into the console, so agents stopped juggling windows, and then retired the old app.",
    ],
    tags: ["Shared package", "Migration"],
    pkg: "@ws/widgets/menu",
    rect: REGIONS.rail,
  },
  {
    id: "chat",
    title: "Real-time chat",
    summary: "Where the conversation with the customer happens.",
    story: [
      "Messages arrive over WebSockets. Drafts, pinned chats and a resizable panel that remembers its size.",
      "I migrated the whole chat app from JavaScript and Redux-Saga to TypeScript and MobX on my own, and that move then became the standard for the rest of the platform.",
    ],
    tags: ["WebSockets", "TypeScript", "MobX"],
    pkg: "@ws/widgets/chat",
    rect: REGIONS.chat,
  },
  {
    id: "panel",
    title: "Widget panel",
    summary: "40+ widgets, each one its own package.",
    story: [
      "Every tab is a widget built and versioned on its own and loaded into the console at runtime, so teams could ship without stepping on each other.",
      "I started and led the merge of about 35 separately released repos into one monorepo, defined its structure and package boundaries, and migrated about 25 widgets myself.",
    ],
    tags: ["Micro-frontends", "Monorepo"],
    pkg: "@ws/widgets",
    rect: REGIONS.tabs,
  },
  {
    id: "accounts",
    title: "Money",
    summary: "Payments, cards and transactions.",
    story: [
      "The screens where agents act on real money: transactions, payments, cards and billing. Correctness and permissions matter more than anywhere else.",
      "I looked after these for four years, built the payee confirmation step on outgoing payments, and built the beneficiaries tool from scratch.",
    ],
    tags: ["Fintech", "Permissions"],
    pkg: "@ws/widgets/accounts",
    rect: REGIONS.widget,
    tab: "accounts",
  },
  {
    id: "compliance",
    title: "Compliance reviews",
    summary: "KYB and KYC due diligence.",
    story: [
      "The checklists compliance agents work through to review a business: its details, the people behind it, who owns it, and its documents.",
      "I owned the business review tool and kept evolving it as the process changed, including the launch in Australia.",
    ],
    tags: ["KYB", "KYC", "Regulated UI"],
    pkg: "@ws/widgets/compliance",
    rect: REGIONS.widget,
    tab: "compliance",
  },
  {
    id: "tasks",
    title: "Tasks and investigations",
    summary: "What needs doing, and who's on it.",
    story: [
      "Each agent's task queue, plus the forms behind payment disputes and financial-crime investigations.",
      "I rebuilt the task widget in TypeScript and retired the two older packages it replaced.",
    ],
    tags: ["Disputes", "Workflows"],
    pkg: "@ws/widgets/tasks",
    rect: REGIONS.widget,
    tab: "tasks",
  },
  {
    id: "timeline",
    title: "Case timeline",
    summary: "A customer's whole story in one line.",
    story: [
      "Chat, documents, receipts and compliance checks in one timeline, so any agent can pick up a case without asking around.",
      "I owned its frontend.",
    ],
    tags: ["Case management"],
    pkg: "@ws/widgets/cases",
    rect: REGIONS.widget,
    tab: "history",
  },
  {
    id: "design-system",
    title: "Design system",
    summary: "The parts everything is built from.",
    story: [
      "I rebuilt the shared component library on React Aria, so every button, field and menu works with a keyboard and a screen reader by default.",
      "New component APIs, interaction tests and Storybook docs. I led its adoption across 20+ codebases and removed the legacy components.",
    ],
    tags: ["React Aria", "Accessibility", "Storybook"],
    pkg: "@ws/ui",
  },
  {
    id: "platform",
    title: "Platform library",
    summary: "Everything under the UI.",
    story: [
      "Typed API clients, auth and permissions, forms, analytics, error tracking and hotkeys, shared by every widget.",
      "Changes here reach 40+ widgets at once, so they ship carefully and in step.",
    ],
    tags: ["TypeScript", "Shared library"],
    pkg: "@ws/utils",
  },
];

export const BACKSTAGE = [
  {
    id: "releases",
    title: "Releases",
    text: "Version bumps that people did by hand several times a day became an automated, reviewed workflow.",
  },
  {
    id: "direction",
    title: "Technical direction",
    text: "Spotted platform risks, shaped the roadmap, ran technical syncs and reviewed 700+ pull requests across teams.",
  },
  {
    id: "ai",
    title: "AI standards",
    text: "Wrote standards for AI-assisted development and review. 22 engineers across 6+ teams adopted them, and human review comments per pull request fell by 45%.",
  },
];

export function findPart(id: PartId) {
  return PARTS.find((part) => part.id === id)!;
}

// Parts with a place on screen, in reading order
export const VISIBLE_PARTS = PARTS.filter((part) => part.rect || part.id === "design-system");
