export function fitScene(frame: HTMLElement, scene: HTMLElement) {
  const observer = new ResizeObserver(() => {
    frame.style.setProperty("--scale", String(frame.clientWidth / scene.offsetWidth));
  });

  observer.observe(frame);
  observer.observe(scene);

  return () => observer.disconnect();
}
