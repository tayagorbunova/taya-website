import { areaOf, STOPS, type StopId } from "../stops";

type PopUpProps = {
  selected: StopId;
};

export function PopUp({ selected }: PopUpProps) {
  return (
    <div className="pop-up">
      {(Object.keys(STOPS) as StopId[]).map((id) => (
        <div key={id} className="town" aria-hidden={selected !== id}>
          <p className="area">{areaOf(id)}</p>
          <p className="city">{STOPS[id].city}</p>
          {STOPS[id].text && <p className="text-line">{STOPS[id].text}</p>}
        </div>
      ))}
    </div>
  );
}
