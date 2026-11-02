import { Link } from "react-router";
import { EXPLORATIONS, stageOptions } from "./registry";
import { LAB_ROUTE } from "./routes";
import type { Exploration } from "./types";
import "./lab.css";

function describe(exploration: Exploration) {
  const count = stageOptions(exploration.stage).length;
  const noun = exploration.stage.kind === "versions" ? "version" : "state";

  return `${count} ${count === 1 ? noun : `${noun}s`}`;
}

export function LabIndex() {
  return (
    <main className="lab-index" data-lab-chrome>
      <h1>Lab</h1>
      {EXPLORATIONS.length === 0 && <p>No explorations yet.</p>}
      <ul>
        {EXPLORATIONS.map((exploration) => (
          <li key={exploration.id}>
            <Link to={`${LAB_ROUTE}/${exploration.id}`}>
              {exploration.title}
              <small>{describe(exploration)}</small>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
