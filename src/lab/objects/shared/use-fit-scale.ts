import { useEffect, useRef, useState } from "react";

export function useFitScale(width: number, maxScale = 1) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      if (entry) {
        setScale(Math.min(maxScale, entry.contentRect.width / width));
      }
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, [width, maxScale]);

  return { ref, scale };
}
