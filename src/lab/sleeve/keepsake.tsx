import "./keepsake.css";

// Alternating bar and gap widths, starting and ending with a bar
const BAR_WIDTHS = [2, 1, 1, 1, 3, 1, 1, 2, 2, 1, 1, 1, 3, 2, 1, 1, 2, 1, 1, 3, 1, 1, 2];
const BARCODE_WIDTH = BAR_WIDTHS.reduce((total, width) => total + width, 0);
const BARS = BAR_WIDTHS.flatMap((width, index) =>
  index % 2 === 0
    ? [{ x: BAR_WIDTHS.slice(0, index).reduce((total, gap) => total + gap, 0), width }]
    : [],
);

function Barcode() {
  return (
    <svg className="pass__barcode" viewBox={`0 0 ${BARCODE_WIDTH} 10`} preserveAspectRatio="none">
      {BARS.map((bar) => (
        <rect key={bar.x} x={bar.x} width={bar.width} height="10" />
      ))}
    </svg>
  );
}

type KeepsakeProps = {
  kind: string;
};

// Something horizontal tucked under the flap, lying on the CV
export function Keepsake({ kind }: KeepsakeProps) {
  if (kind === "boarding pass") {
    return (
      <div className="keepsake keepsake--pass" aria-hidden="true">
        <p className="pass__header">Boarding pass</p>
        <div className="pass__body">
          <div className="pass__route">
            <p className="pass__code">VVO</p>
            <svg className="pass__plane" viewBox="0 0 24 24">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
            </svg>
            <p className="pass__code">DXB</p>
            <p className="pass__city">Vladivostok</p>
            <span />
            <p className="pass__city">Dubai</p>
          </div>
          <p className="pass__details">
            <span>Gate B7</span>
            <span>Boards 06:40</span>
          </p>
        </div>
        <div className="pass__stub">
          <p className="pass__seat">12A</p>
          <Barcode />
        </div>
      </div>
    );
  }

  if (kind === "business card") {
    return (
      <div className="keepsake keepsake--card" aria-hidden="true">
        <p className="card__name">Taya Gorbunova</p>
        <p className="card__role">Product Engineer</p>
        <p className="card__contact">gorbunovataisia@gmail.com</p>
      </div>
    );
  }

  return (
    <div className="keepsake keepsake--ticket" aria-hidden="true">
      <div className="ticket__main">
        <p className="ticket__venue">Polytechnic Museum</p>
        <p className="ticket__admit">Admit one</p>
        <p className="ticket__small">Moscow · Hall 3</p>
      </div>
      <div className="ticket__stub">
        <p className="ticket__number">№ 004128</p>
      </div>
    </div>
  );
}
