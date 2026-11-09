import { useEffect, useState } from "react";

export function useSceneScale(sceneWidth: number, sceneHeight: number) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function fit() {
      const width = (window.innerWidth - 32) / sceneWidth;
      const height = (window.innerHeight - 120) / sceneHeight;

      setScale(Math.min(1, width, height));
    }

    fit();
    window.addEventListener("resize", fit);

    return () => window.removeEventListener("resize", fit);
  }, [sceneWidth, sceneHeight]);

  return scale;
}
