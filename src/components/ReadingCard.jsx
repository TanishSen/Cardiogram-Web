export default function ReadingCard({ title, value, unit, note }) {
  return (
    <section className="reading">
      <h2>{title}</h2>
      <p className="reading-value">
        {value} <span>{unit}</span>
      </p>
      <p className="reading-note">{note}</p>
    </section>
  );
}
