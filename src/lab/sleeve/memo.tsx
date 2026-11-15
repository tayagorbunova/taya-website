// A sticky note on the flap, with stand-in handwriting until the owner sends their own
export function Memo() {
  return (
    <div className="memo" aria-hidden="true">
      <p className="memo__writing">
        Hi there!
        <br />
        Pick a stamp
        <br />
        to look around.
        <br />
        T.
      </p>
    </div>
  );
}
