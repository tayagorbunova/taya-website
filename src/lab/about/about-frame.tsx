import { useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

type AboutFrameProps = {
  css: string;
  children: ReactNode;
};

const ABOUT_PAGE = "/about";

function forwardKey(event: KeyboardEvent) {
  window.dispatchEvent(new KeyboardEvent("keydown", { key: event.key }));
}

export function AboutFrame({ css, children }: AboutFrameProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [content, setContent] = useState<Element | null>(null);

  function findContent() {
    const page = frameRef.current?.contentDocument;
    const isAbout = page?.documentElement.dataset["page"] === "about";

    setContent(isAbout ? (page?.querySelector(".page .content") ?? null) : null);
  }

  function handleLoad() {
    findContent();

    const page = frameRef.current?.contentDocument;

    page?.addEventListener("astro:after-swap", findContent);
    page?.addEventListener("keydown", forwardKey);
  }

  return (
    <>
      <iframe
        ref={frameRef}
        title="About page"
        src={ABOUT_PAGE}
        onLoad={handleLoad}
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0 }}
      />
      {content &&
        createPortal(
          <div className="about-lab">
            <style>{css}</style>
            {children}
          </div>,
          content,
        )}
    </>
  );
}
