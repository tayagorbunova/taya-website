import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { PopUp } from "../pop-up/pop-up";
import { areaOf, STOPS, type StopId } from "../stops";
import { TOUR } from "./coordinates";
import { startGlobe, type GlobeLook } from "./globe-view";

const LOOK: GlobeLook = {
  size: 300,
  tilt: 32,
  gridStep: 20,
  lineWidth: 1,
  lineStrength: 15,
  land: "var(--olive)",
  line: "var(--white)",
};

const TURN_SECONDS = 0.6;
const STAY_SECONDS = 1.5;

const PAUSE_ICON = "M2 1h2v8H2zM6 1h2v8H6z";
const PLAY_ICON = "M2.5 1 9 5 2.5 9z";

const IDS = Object.keys(STOPS) as StopId[];

type GlobeProps = {
  style: CSSProperties;
};

export function Globe({ style }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinRefs = useRef(new Map<StopId, HTMLButtonElement>());
  const globeRef = useRef<ReturnType<typeof startGlobe>>(null);
  const [selected, setSelected] = useState<StopId>(TOUR[0]!);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const globe = startGlobe({
      canvas: canvasRef.current!,
      look: LOOK,
      turnSeconds: TURN_SECONDS,
      staySeconds: STAY_SECONDS,
      onPlace: (id, place) => {
        const pin = pinRefs.current.get(id);

        pin?.style.setProperty("--x", `${place.x}%`);
        pin?.style.setProperty("--y", `${place.y}%`);
        pin?.classList.toggle("behind", place.depth < 0.05);
      },
      onSelect: setSelected,
    });

    globeRef.current = globe;

    return globe.stop;
  }, []);

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    globeRef.current?.hold();
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      globeRef.current?.drag(event.movementX, event.movementY);
    }
  }

  function select(id: StopId) {
    globeRef.current?.pause();
    setSelected(id);
  }

  function togglePlaying() {
    if (isPlaying) {
      globeRef.current?.stopTour();
    } else {
      globeRef.current?.startTour();
    }

    setIsPlaying(!isPlaying);
  }

  function turnTo(id: StopId) {
    select(id);
    globeRef.current?.turnTo(id);
  }

  return (
    <div
      className="globe-group"
      style={{ "--globe-size": `${LOOK.size}px`, ...style } as CSSProperties}
    >
      <div
        className="globe"
        onPointerEnter={() => globeRef.current?.pause()}
        onPointerLeave={() => globeRef.current?.resume()}
      >
        <canvas
          ref={canvasRef}
          className="globe-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onLostPointerCapture={() => globeRef.current?.release()}
        />
        {IDS.map((id) => (
          <button
            key={id}
            ref={(pin) => {
              if (pin) {
                pinRefs.current.set(id, pin);
              }
            }}
            type="button"
            className="pin"
            aria-label={`${STOPS[id].city}, ${areaOf(id)}`}
            aria-pressed={selected === id}
            onClick={() => turnTo(id)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                select(id);
              }
            }}
          >
            <span className="dot" />
          </button>
        ))}
      </div>
      <div className="side">
        <button
          type="button"
          className="play"
          aria-label={isPlaying ? "Pause the globe" : "Play the globe"}
          onClick={togglePlaying}
        >
          <svg viewBox="0 0 10 10" aria-hidden="true">
            <path d={isPlaying ? PAUSE_ICON : PLAY_ICON} />
          </svg>
        </button>
        <PopUp selected={selected} />
      </div>
    </div>
  );
}
