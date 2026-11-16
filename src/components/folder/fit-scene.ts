export function fitScene(frame: HTMLElement, scene: HTMLElement) {
  const observer = new ResizeObserver(() => {
    const scale = Math.min(
      1,
      frame.clientWidth / scene.offsetWidth,
      frame.clientHeight / scene.offsetHeight,
    );

    frame.style.setProperty("--scale", String(scale));
  });

  observer.observe(frame);
  observer.observe(scene);

  return () => observer.disconnect();
}
