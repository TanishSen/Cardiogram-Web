import "./Header.css";

const formatDate = (value) =>
  new Date(value).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export default function Header({ session, onPrevious, onNext }) {
  return (
    <header className="header">
      <div>
        <h1>Cardiogram</h1>
        <p className="header-sample">Sample data, not real patients</p>
      </div>
      <div className="header-session">
        <div className="header-user">{session.user_id}</div>
        <div className="header-date">
          <strong>Session {session.id}</strong>
          <span>{formatDate(session.date)}</span>
        </div>
        <button type="button" onClick={onPrevious} disabled={!onPrevious} aria-label="Previous session">
          ←
        </button>
        <button type="button" onClick={onNext} disabled={!onNext} aria-label="Next session">
          →
        </button>
      </div>
    </header>
  );
}
