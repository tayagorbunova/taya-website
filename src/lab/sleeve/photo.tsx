import polaroid from "./polaroid.png";

// The owner's Polaroid, tucked under the flap
export function Photo() {
  return (
    <div className="photo" aria-hidden="true">
      <img className="photo__picture" src={polaroid.src} alt="" />
    </div>
  );
}
