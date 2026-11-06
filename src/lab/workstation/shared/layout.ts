export type Rect = { x: number; y: number; w: number; h: number };

// The console is drawn on a fixed scene so every overlay can line up with its regions
export const SCENE = { width: 1120, height: 700 };

export const REGIONS = {
  rail: { x: 0, y: 0, w: 64, h: 700 },
  topbar: { x: 64, y: 0, w: 1056, h: 48 },
  chat: { x: 64, y: 48, w: 456, h: 652 },
  panel: { x: 520, y: 48, w: 600, h: 652 },
  tabs: { x: 520, y: 48, w: 600, h: 44 },
  widget: { x: 520, y: 92, w: 600, h: 608 },
} satisfies Record<string, Rect>;

export type RegionId = keyof typeof REGIONS;

export function rectStyle({ x, y, w, h }: Rect) {
  return { left: x, top: y, width: w, height: h };
}

export function centre({ x, y, w, h }: Rect) {
  return { x: x + w / 2, y: y + h / 2 };
}
