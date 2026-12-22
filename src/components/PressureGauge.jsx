const CENTER_X = 150;
const CENTER_Y = 130;

// A half circle from left to right, filled up to where the value sits between min and max
function arc(radius, value, min, max) {
  const share = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const angle = Math.PI * (1 - share);
  const x = CENTER_X + Math.cos(angle) * radius;
  const y = CENTER_Y - Math.sin(angle) * radius;
  return `M ${CENTER_X - radius} ${CENTER_Y} A ${radius} ${radius} 0 0 1 ${x} ${y}`;
}

function Arc({ radius, value, min, max, width, color }) {
  const line = { fill: "none", strokeWidth: width, strokeLinecap: "round" };
  return (
    <>
      <path d={arc(radius, max, min, max)} style={{ ...line, stroke: "#e5e7eb" }} />
      <path d={arc(radius, value, min, max)} style={{ ...line, stroke: color }} />
    </>
  );
}

export default function PressureGauge({ systole, diastole }) {
  return (
    <section className="reading gauge">
      <h2>Pressure range</h2>
      <svg viewBox="0 0 300 150" role="img" aria-label={`Systolic ${systole}, diastolic ${diastole} mmHg`}>
        <Arc radius={105} value={systole} min={70} max={180} width={22} color="#1a8fb0" />
        <Arc radius={70} value={diastole} min={50} max={120} width={14} color="#3c9a45" />
        <text x={CENTER_X} y={104} className="gauge-systole">{systole}</text>
        <text x={CENTER_X} y={130} className="gauge-diastole">{diastole}</text>
      </svg>
      <p className="reading-note">
        <b className="gauge-key-systole">Systolic</b> from 70 to 180 and <b className="gauge-key-diastole">diastolic</b> from
        50 to 120 mmHg.
      </p>
    </section>
  );
}
