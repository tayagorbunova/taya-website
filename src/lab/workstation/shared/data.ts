// Everything here is invented. No real customers, agents or rules.

export type TabId = "profile" | "accounts" | "compliance" | "tasks" | "history";

export const TABS: { id: TabId; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "accounts", label: "Accounts" },
  { id: "compliance", label: "Compliance" },
  { id: "tasks", label: "Tasks" },
  { id: "history", label: "History" },
];

export type RailId = "chat" | "cases" | "search" | "ask" | "tools";

export const RAIL: { id: RailId; label: string }[] = [
  { id: "chat", label: "Chat" },
  { id: "cases", label: "My cases" },
  { id: "search", label: "Search customers" },
  { id: "ask", label: "Ask" },
  { id: "tools", label: "Tools" },
];

export const OPEN_CUSTOMERS = [
  { id: "bramble", label: "Bramble & Fern", unread: 0 },
  { id: "otter", label: "Otter Bakery", unread: 2 },
  { id: "kiln", label: "Kiln Studio", unread: 0 },
];

export const customer = {
  company: "Bramble & Fern Ltd",
  person: "Mia Holloway",
  role: "Director",
  plan: "Business",
  since: "2021",
  market: "UK",
};

export type Message = {
  id: string;
  from: "customer" | "agent" | "system";
  text: string;
  time: string;
};

export const CONVERSATION: Message[] = [
  {
    id: "m1",
    from: "customer",
    text: "Hi! A payment to our flour supplier didn't go through this morning",
    time: "09:12",
  },
  { id: "m2", from: "agent", text: "Morning Mia, let me take a look", time: "09:13" },
  {
    id: "m3",
    from: "system",
    text: "Payment of £1,240.00 to Millstone Flour is on hold",
    time: "09:13",
  },
  {
    id: "m4",
    from: "agent",
    text: "Found it. It needed a quick confirmation from us, all done. It should land within the hour.",
    time: "09:15",
  },
  { id: "m5", from: "customer", text: "Amazing, thank you!", time: "09:16" },
];

export const CUSTOMER_REPLIES = [
  "Oh great, thanks for the quick help",
  "Could you also send me last month's statement?",
  "Perfect, that's everything for today",
];

export const balance = "£12,480.20";

export const TRANSACTIONS = [
  { id: "t1", name: "Millstone Flour", detail: "Payment", amount: "−£1,240.00", status: "on hold" },
  { id: "t2", name: "Corner Café", detail: "Card ··4417", amount: "−£8.40", status: "" },
  { id: "t3", name: "Rowan Deli", detail: "Invoice paid", amount: "+£640.00", status: "" },
  { id: "t4", name: "Hardware Hub", detail: "Card ··0932", amount: "−£56.20", status: "" },
  { id: "t5", name: "Savings pot", detail: "Transfer", amount: "−£500.00", status: "" },
];

export const CARDS = [
  { id: "c1", last4: "4417", holder: "Mia H.", frozen: false },
  { id: "c2", last4: "0932", holder: "Theo B.", frozen: false },
];

export const CHECKLIST = [
  { id: "k1", label: "Business details", done: true },
  { id: "k2", label: "Directors", done: true },
  { id: "k3", label: "Owners and controllers", done: true },
  { id: "k4", label: "Proof of address", done: false },
  { id: "k5", label: "Nature of business", done: false },
];

export const TASKS = [
  { id: "a1", title: "Confirm supplier payment", due: "Today", done: true },
  { id: "a2", title: "Request new proof of address", due: "Fri", done: false },
  { id: "a3", title: "Answer invoice question", due: "Next week", done: false },
];

export type TimelineKind = "chat" | "payment" | "document" | "receipt" | "check" | "note";

export const TIMELINE: { id: string; kind: TimelineKind; title: string; time: string }[] = [
  { id: "e1", kind: "chat", title: "Chat about a held payment", time: "09:12" },
  { id: "e2", kind: "payment", title: "Payment confirmed", time: "09:15" },
  { id: "e3", kind: "document", title: "Proof of address uploaded", time: "Mon" },
  { id: "e4", kind: "receipt", title: "Receipt matched to card payment", time: "Mon" },
  { id: "e5", kind: "check", title: "Business details confirmed", time: "Last wk" },
  { id: "e6", kind: "note", title: "Agent note added", time: "Last wk" },
];
