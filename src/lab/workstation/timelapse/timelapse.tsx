import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { VersionProps } from "../../version-props";
import { Console, type Flags } from "../shared/console";
import type { TabId } from "../shared/data";
import { REGIONS, SCENE } from "../shared/layout";
import type { PartId } from "../shared/parts";
import { Fit, SketchPage } from "../shared/sketch";
import "./timelapse.css";

const SIDE_X = SCENE.width + 44;
const SIDE_W = 400;
const W = SIDE_X + SIDE_W;
const H = SCENE.height + 190;
const FIRST = 2022;
const LAST = 2026;
const STEP_MS = 2500;
const FLASH_MS = 1200;

type Year = 2022 | 2023 | 2024 | 2025 | 2026;

type Milestone = {
  year: Year;
  short: string;
  title: string;
  lines: string[];
  flags: Flags;
  // What lights up in the console when the year arrives
  flash: PartId;
};

const MILESTONES: Milestone[] = [
  {
    year: 2022,
    short: "Joined",
    title: "Joined the team",
    lines: [
      "I set up the MobX state architecture for the console.",
      "The chat still ran on JavaScript and Redux-Saga.",
    ],
    flags: { modernControls: false, history: false, ask: false, cases: false, searchInside: false },
    flash: "shell",
  },
  {
    year: 2023,
    short: "Chat rewrite",
    title: "The chat, rewritten",
    lines: [
      "I migrated the whole chat app to TypeScript and MobX on my own.",
      "TypeScript and MobX then became the standard for the platform.",
    ],
    flags: { modernControls: false, history: false, ask: false, cases: false, searchInside: false },
    flash: "chat",
  },
  {
    year: 2024,
    short: "React Aria",
    title: "New design system",
    lines: [
      "I rebuilt the component library on React Aria, so every control works with a keyboard and a screen reader.",
      "Then led its adoption across 20+ codebases.",
    ],
    flags: { modernControls: true, history: false, ask: false, cases: false, searchInside: false },
    flash: "design-system",
  },
  {
    year: 2025,
    short: "Monorepo",
    title: "One monorepo",
    lines: [
      "About 35 separately released repos became one monorepo of 40+ widgets. I migrated about 25 myself.",
      "Hand-made version bumps became an automated release workflow.",
      "Customer search moved into the console, and case management arrived.",
    ],
    flags: { modernControls: true, history: false, ask: false, cases: true, searchInside: true },
    flash: "rail",
  },
  {
    year: 2026,
    short: "Timeline + Ask",
    title: "Timeline, Ask, direction",
    lines: [
      "The case timeline and Ask, the AI assistant, joined the console.",
      "I led the frontend's technical direction.",
      "My AI-assisted development standards: 22 engineers, 6+ teams, 45% fewer human review comments.",
    ],
    flags: { modernControls: true, history: true, ask: true, cases: true, searchInside: true },
    flash: "timeline",
  },
];

// The stack of each year, oldest first. A row shows what it replaced in the year it changed.
const STACK: { label: string; values: Record<Year, string> }[] = [
  {
    label: "Language",
    values: {
      2022: "JavaScript",
      2023: "TypeScript",
      2024: "TypeScript",
      2025: "TypeScript",
      2026: "TypeScript",
    },
  },
  {
    label: "State",
    values: { 2022: "Redux-Saga + MobX", 2023: "MobX", 2024: "MobX", 2025: "MobX", 2026: "MobX" },
  },
  {
    label: "Components",
    values: {
      2022: "legacy kit",
      2023: "legacy kit",
      2024: "React Aria",
      2025: "React Aria",
      2026: "React Aria",
    },
  },
  {
    label: "Build",
    values: {
      2022: "CRA, Webpack",
      2023: "CRA, Webpack",
      2024: "CRA, Webpack",
      2025: "Vite",
      2026: "Vite",
    },
  },
];

// The repos diagram: about 35 scattered packages that fold into one monorepo of 40+ cells
const REPOS = 35;
const CELLS = 42;
const MINE = 25;
const COLS = 7;
const CELL = { w: 48, h: 28, gap: 6 };
const MONO = { x: 14, y: 40 };

function noise(i: number, k: number) {
  const n = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;

  return n - Math.floor(n);
}

const PACKAGES = Array.from({ length: CELLS }, (_, i) => {
  const col = i % 6;
  const row = Math.floor(i / 6);

  return {
    id: i,
    version: `v${1 + Math.floor(noise(i, 1) * 5)}.${Math.floor(noise(i, 2) * 14)}.${Math.floor(noise(i, 3) * 9)}`,
    loose: {
      x: 6 + col * 64 + (noise(i, 4) - 0.5) * 16 + (row % 2) * 10,
      y: 8 + row * 42 + (noise(i, 5) - 0.5) * 10,
      r: (noise(i, 6) - 0.5) * 14,
    },
    packed: {
      x: MONO.x + (i % COLS) * (CELL.w + CELL.gap),
      y: MONO.y + Math.floor(i / COLS) * (CELL.h + CELL.gap),
    },
  };
});

function milestone(year: number) {
  return MILESTONES.find((item) => item.year === year) ?? MILESTONES[0]!;
}

export function Timelapse({ values }: VersionProps) {
  const look = String(values.look);
  const autoplay = String(values.autoplay) === "on";
  const consoleRef = useRef<HTMLDivElement>(null);
  const [year, setYear] = useState<Year>(FIRST);
  const [playing, setPlaying] = useState(autoplay);
  const [seenAutoplay, setSeenAutoplay] = useState(autoplay);
  const [flash, setFlash] = useState<PartId | null>(null);
  const [chosenTab, setChosenTab] = useState<TabId | null>(null);
  const [externalY, setExternalY] = useState<number | null>(null);
  const seenYear = useRef(year);
  const current = milestone(year);
  const merged = year >= 2025;
  const tab = chosenTab ?? (year >= 2026 ? "history" : "accounts");

  if (autoplay !== seenAutoplay) {
    setSeenAutoplay(autoplay);
    setPlaying(autoplay);
  }

  // Autoplay walks the milestones on a loop
  useEffect(() => {
    if (!playing) {
      return;
    }

    const timer = window.setTimeout(
      () => setYear((y) => (y >= LAST ? FIRST : ((y + 1) as Year))),
      STEP_MS,
    );

    return () => window.clearTimeout(timer);
  }, [playing, year]);

  // Whatever changed this year gets a brief accent
  useEffect(() => {
    if (seenYear.current === year) {
      return;
    }

    seenYear.current = year;
    setChosenTab(null);
    setFlash(current.flash);

    const timer = window.setTimeout(() => setFlash(null), FLASH_MS);

    return () => window.clearTimeout(timer);
  }, [year, current.flash]);

  // The separate-search icon moves as rail items come and go, so its note follows it
  useLayoutEffect(() => {
    const icon = consoleRef.current?.querySelector<HTMLElement>(".wsk-rail__external");

    setExternalY(icon ? icon.offsetTop + icon.offsetHeight / 2 : null);
  }, [year, look]);

  function choose(next: number) {
    setYear(Math.min(LAST, Math.max(FIRST, next)) as Year);
  }

  const progress = (year - FIRST) / (LAST - FIRST);

  return (
    <SketchPage look={look} wobble={Number(values.wobble)} version="timelapse">
      <Fit width={W} height={H}>
        <div className="tl" data-year={year}>
          <div className="tl__board">
            <Console
              ref={consoleRef}
              flags={current.flags}
              highlight={flash}
              tab={tab}
              onTab={setChosenTab}
            />

            {/* Stickers on the console for changes it can't show by itself */}
            <span
              className="tl__sticker wsk-hand"
              key={`chat-${year >= 2023}`}
              style={{ left: REGIONS.chat.x + REGIONS.chat.w - 24, top: REGIONS.chat.y + 72 }}
            >
              {year >= 2023 ? "TypeScript + MobX" : "JavaScript + Redux-Saga"}
            </span>
            <span
              className="tl__sticker wsk-hand"
              key={`repo-${merged}`}
              style={{ left: REGIONS.tabs.x + REGIONS.tabs.w - 14, top: SCENE.height - 46 }}
            >
              {merged ? "lives in the monorepo" : "its own repo, released on its own"}
            </span>
            {externalY !== null && (
              <span
                className="tl__aside wsk-hand"
                style={{ left: REGIONS.rail.w + 8, top: externalY }}
              >
                ← customer search, still a separate app
              </span>
            )}
          </div>

          <aside className="tl__side" style={{ left: SIDE_X, width: SIDE_W }}>
            <article className="tl__note wsk-sketchy" key={year}>
              <p className="tl__year wsk-hand">{year}</p>
              <h2 className="tl__title wsk-hand">{current.title}</h2>
              {current.lines.map((line) => (
                <p key={line} className="tl__line">
                  {line}
                </p>
              ))}
            </article>

            <section className="tl__stack">
              <p className="tl__label wsk-hand">Stack in {year}</p>
              <dl>
                {STACK.map((row) => {
                  const now = row.values[year];
                  const before = year > FIRST ? row.values[(year - 1) as Year] : now;

                  return (
                    <div
                      key={row.label}
                      className="tl__stack-row"
                      data-changed={before !== now || undefined}
                    >
                      <dt>{row.label}</dt>
                      <dd>
                        {before !== now && <s>{before}</s>}
                        <span key={now}>{now}</span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            <section className="tl__repos" data-merged={merged || undefined}>
              <p className="tl__label wsk-hand">
                {merged ? "One monorepo, 40+ widgets" : "About 35 repos, each released on its own"}
              </p>
              <div className="tl__repos-field">
                <span className="tl__mono">
                  <span className="tl__mono-name">@ws/widgets</span>
                  <span className="tl__legend">
                    <span className="tl__legend-dot" /> migrated by me, about 25
                  </span>
                </span>
                {PACKAGES.map((pkg) => {
                  const extra = pkg.id >= REPOS;
                  const place = merged ? pkg.packed : pkg.loose;
                  const rotate = merged ? 0 : pkg.loose.r;

                  return (
                    <span
                      key={pkg.id}
                      className="tl__pkg"
                      data-extra={extra || undefined}
                      data-mine={(merged && pkg.id < MINE) || undefined}
                      style={{
                        transform: `translate(${place.x}px, ${place.y}px) rotate(${rotate}deg)`,
                        transitionDelay: `${(merged ? pkg.id : REPOS - pkg.id) * 14}ms`,
                      }}
                    >
                      <span className="tl__pkg-version">{pkg.version}</span>
                    </span>
                  );
                })}
              </div>
            </section>
          </aside>

          <div className="tl__timeline" style={{ top: SCENE.height + 40 }}>
            <div className="tl__controls">
              <button
                type="button"
                className="tl__play wsk-hand"
                onClick={() => setPlaying((value) => !value)}
                aria-label={playing ? "Pause the time-lapse" : "Play the time-lapse"}
              >
                {playing ? "❚❚ pause" : "▶ play"}
              </button>
            </div>

            <div className="tl__slider">
              <svg
                className="tl__track wsk-sketchy"
                viewBox="0 0 1000 40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 21 C 160 17, 330 25, 500 20 S 840 17, 998 21" />
                <path
                  className="tl__track-done"
                  d="M2 21 C 160 17, 330 25, 500 20 S 840 17, 998 21"
                  pathLength={1}
                  style={{ strokeDashoffset: 1 - progress }}
                />
              </svg>
              <ol className="tl__ticks">
                {MILESTONES.map((item, index) => (
                  <li
                    key={item.year}
                    style={{ left: `${(index / (MILESTONES.length - 1)) * 100}%` }}
                  >
                    <button
                      type="button"
                      className="tl__tick"
                      data-active={item.year === year || undefined}
                      data-past={item.year < year || undefined}
                      tabIndex={-1}
                      onClick={() => {
                        setPlaying(false);
                        choose(item.year);
                      }}
                    >
                      <span className="tl__tick-year wsk-hand">{item.year}</span>
                      <span className="tl__tick-name">{item.short}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <span
                className="tl__thumb wsk-hand"
                style={{ left: `${progress * 100}%` }}
                aria-hidden="true"
              >
                {year}
              </span>
              <input
                className="tl__input"
                type="range"
                min={FIRST}
                max={LAST}
                step={1}
                value={year}
                aria-label="Year"
                aria-valuetext={`${year}: ${current.title}`}
                onPointerDown={() => setPlaying(false)}
                onKeyDown={() => setPlaying(false)}
                onChange={(event) => choose(Number(event.target.value))}
              />
            </div>
          </div>
        </div>
      </Fit>
    </SketchPage>
  );
}
