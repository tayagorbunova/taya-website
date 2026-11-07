import { useState, type ReactNode } from "react";
import type { Rect } from "../shared/layout";

// One design-system checkbox, drawn large with notes, at 1200 × 720.
// BOX is where the console's "Proof of address" checkbox lands when the camera arrives.
export const BOX = { x: 330, y: 360, size: 92 };

// How much bigger this scene is than the console it's nested in
export const COMPONENT_RATIO = 5;

// Where the code scene is nested: just around the box, in the viewport's 5:3 shape
export const CODE_SLOT: Rect = { x: BOX.x - 50, y: BOX.y - 30, w: 100, h: 60 };

export function Component({ active, children }: { active: boolean; children: ReactNode }) {
  const [checked, setChecked] = useState(false);

  return (
    <div className="zoom-component">
      <span className="zoom-scene__paper" aria-hidden="true" />

      <svg
        className="zoom-component__marks"
        viewBox="0 0 1200 720"
        width={1200}
        height={720}
        aria-hidden="true"
      >
        {/* The console row at 5×, running off the right edge the way the real one does */}
        <rect
          className="zoom-component__card"
          x={BOX.x - 105}
          y={BOX.y - 105}
          width={1100}
          height={210}
          rx={24}
        />
        <rect
          className="zoom-component__ring"
          x={BOX.x - 62}
          y={BOX.y - 62}
          width={124}
          height={124}
          rx={26}
        />
        {/* Arrows, from each note to the thing it names */}
        <path className="zoom-component__arrow" d="M196 196c26 16 44 42 58 92m-18-12 18 12 6-22" />
        <path
          className="zoom-component__arrow"
          d="M186 556c40-10 84-44 106-122m-20 14 20-14 10 22"
        />
        <path
          className="zoom-component__arrow"
          d="M700 214c-30 12-50 40-56 86m-12-20 12 20 16-16"
        />
        <path
          className="zoom-component__arrow"
          d="M800 548c-14-30-30-64-44-138m-12 22 12-22 16 18"
        />
      </svg>

      <label
        className="zoom-component__row"
        style={{ left: BOX.x - BOX.size / 2, top: BOX.y - BOX.size / 2 }}
      >
        <input
          className="zoom-component__input"
          type="checkbox"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
          tabIndex={active ? 0 : -1}
        />
        <span
          className="zoom-component__box"
          style={{ width: BOX.size, height: BOX.size }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 92 92" width={92} height={92}>
            <path className="zoom-component__tick" d="M22 48l16 16 32-36" pathLength={1} />
          </svg>
        </span>
        <span className="zoom-component__label">Proof of address</span>
      </label>

      <p className="zoom-component__note" style={{ left: 60, top: 116 }}>
        a visible focus ring
        <br />
        for keyboard users
      </p>
      <p className="zoom-component__note" style={{ left: 60, top: 566 }}>
        <kbd>Space</kbd> toggles it.
        <br />
        Try it
      </p>
      <div className="zoom-component__voice" style={{ left: 640, top: 70 }}>
        <span className="zoom-component__note zoom-component__note--small">
          what a screen reader hears
        </span>
        <span className="zoom-component__said">
          “Proof of address”, checkbox, {checked ? "checked" : "not checked"}
        </span>
      </div>
      <p className="zoom-component__note" style={{ left: 720, top: 560 }}>
        <span className="zoom-component__pkg">@ws/ui</span>
        <br />
        built on React Aria
      </p>

      {children}
    </div>
  );
}

// The same checkbox in code. Invented, but the shape of the real thing.
const CODE = `import { useRef } from "react";
import { mergeProps, useCheckbox, useFocusRing } from "react-aria";
import { useToggleState } from "react-stately";

export function Checkbox(props: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  const state = useToggleState(props);
  const { inputProps } = useCheckbox(props, state, ref);
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <label className="ws-checkbox" data-focus={isFocusVisible}>
      <input {...mergeProps(inputProps, focusProps)} ref={ref} />
      <Box checked={state.isSelected} /> {props.children}
    </label>
  );
}`;

const MARKED_LINE = 8;

const TOKEN =
  /("[^"]*")|\b(import|from|export|function|const|return|null)\b|(<\/?)([A-Za-z]+)|\b([A-Z]\w*)\b|\b([a-z]\w*)(?=\()/g;

// A small tinter: keywords, strings, tags, types and calls, in the look's own inks
function tint(line: string) {
  const out: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const [text, str, keyword, open, tag, type, call] = match;
    const at = match.index;

    if (at > last) {
      out.push(line.slice(last, at));
    }

    if (str) {
      out.push(
        <span key={at} className="zoom-code__str">
          {str}
        </span>,
      );
    } else if (keyword) {
      out.push(
        <span key={at} className="zoom-code__kw">
          {keyword}
        </span>,
      );
    } else if (open && tag) {
      out.push(
        <span key={at}>
          {open}
          <span className="zoom-code__tag">{tag}</span>
        </span>,
      );
    } else if (type) {
      out.push(
        <span key={at} className="zoom-code__type">
          {type}
        </span>,
      );
    } else if (call) {
      out.push(
        <span key={at} className="zoom-code__fn">
          {call}
        </span>,
      );
    } else {
      out.push(text);
    }

    last = at + text.length;
  }

  if (last < line.length) {
    out.push(line.slice(last));
  }

  return out;
}

export function Code() {
  const lines = CODE.split("\n");

  return (
    <div className="zoom-code">
      <span className="zoom-scene__paper zoom-scene__paper--solid" aria-hidden="true" />
      <div className="zoom-code__editor">
        <header className="zoom-code__tabs">
          <span className="zoom-code__file">checkbox.tsx</span>
          <span className="zoom-code__path">@ws/ui / src / checkbox</span>
        </header>
        <pre className="zoom-code__body">
          {lines.map((line, index) => (
            <code
              key={index}
              className="zoom-code__line"
              data-marked={index + 1 === MARKED_LINE || undefined}
            >
              <span className="zoom-code__number" aria-hidden="true">
                {index + 1}
              </span>
              {tint(line)}
            </code>
          ))}
        </pre>
      </div>
      <svg
        className="zoom-component__marks"
        viewBox="0 0 1200 720"
        width={1200}
        height={720}
        aria-hidden="true"
      >
        <path
          className="zoom-component__arrow"
          d="M1010 444c-10-40-40-70-96-88m22-10-22 10 14 20"
        />
      </svg>
      <p className="zoom-component__note zoom-code__note" style={{ left: 930, top: 456 }}>
        keyboard and
        <br />
        screen reader
        <br />
        by default
      </p>
    </div>
  );
}
