import { useLayoutEffect, useState, type RefObject } from "react";
import { REGIONS } from "./layout";
import { PARTS, type PartId } from "./parts";

export type Anchor = { x: number; y: number };

type Anchors = Partial<Record<PartId, Anchor>>;

function measure(root: HTMLElement): Anchors {
  const anchors: Anchors = {
    shell: { x: REGIONS.topbar.x + REGIONS.topbar.w * 0.43, y: REGIONS.topbar.y + 24 },
    rail: { x: REGIONS.rail.x + REGIONS.rail.w, y: 150 },
    chat: { x: REGIONS.chat.x + 40, y: REGIONS.chat.y + 90 },
    panel: { x: REGIONS.tabs.x + REGIONS.tabs.w - 40, y: REGIONS.tabs.y + 22 },
  };

  // Tabbed widgets are marked on their tab label, measured because label widths depend on the font
  for (const part of PARTS) {
    const tab = part.tab && root.querySelector<HTMLElement>(`[data-tab="${part.tab}"]`);

    if (tab) {
      anchors[part.id] = {
        x: REGIONS.tabs.x + tab.offsetLeft + tab.offsetWidth - 4,
        y: REGIONS.tabs.y + 8,
      };
    }
  }

  const button = root.querySelector<HTMLElement>(".wsk-topbar .wsk-button");

  if (button) {
    anchors["design-system"] = {
      x: REGIONS.topbar.x + button.offsetLeft + 6,
      y: REGIONS.topbar.y + 8,
    };
  }

  return anchors;
}

// Where each part's mark sits on the scene, in scene pixels
export function useAnchors(consoleRef: RefObject<HTMLElement | null>, look: string) {
  const [anchors, setAnchors] = useState<Anchors>({});

  useLayoutEffect(() => {
    const root = consoleRef.current;
    let cancelled = false;

    if (!root) {
      return;
    }

    setAnchors(measure(root));
    void document.fonts.ready.then(() => {
      if (!cancelled) {
        setAnchors(measure(root));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [consoleRef, look]);

  return anchors;
}
