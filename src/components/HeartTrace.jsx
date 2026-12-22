import "./HeartTrace.css";

const SECONDS = 6;
const WIDTH = 1200;
const HEIGHT = 240;
const BASELINE = 165;

// Position in seconds from the R peak, width in seconds, and height of each wave
const WAVES = [
  [-0.17, 0.025, 14],
  [-0.03, 0.008, -16],
  [0, 0.011, 130],
  [0.03, 0.009, -30],
  [0.24, 0.045, 28],
];

function tracePath(bpm) {
  const beat = 60 / bpm;
  const points = [];
  for (let x = 0; x <= WIDTH; x += 1.5) {
    const time = (x / WIDTH) * SECONDS;
    let height = 0;
    for (let peak = beat / 2; peak < SECONDS + beat; peak += beat) {
      for (const [offset, width, size] of WAVES) {
        height += size * Math.exp(-((time - peak - offset) ** 2) / (2 * width ** 2));
      }
    }
    points.push(`${x},${(BASELINE - height).toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

export default function HeartTrace({ bpm }) {
  return (
    <section className="trace">
      <h2>Heart rate</h2>
      <p className="trace-value">
        {bpm} <span>BPM</span>
      </p>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`ECG-style trace at ${bpm} beats a minute`}>
        <path d={tracePath(bpm)} />
      </svg>
      <p className="trace-note">Six seconds, drawn at this session&apos;s average rate. It is an illustration, not a recording.</p>
    </section>
  );
}
