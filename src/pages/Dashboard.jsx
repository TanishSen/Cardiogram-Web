import { Navigate, useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import HeartTrace from "../components/HeartTrace";
import PressureGauge from "../components/PressureGauge";
import ReadingCard from "../components/ReadingCard";
import { sessions } from "../data/sessions";
import "../App.css";

export default function Dashboard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const index = sessions.findIndex((session) => String(session.id) === id);

  if (index === -1) return <Navigate to={`/dashboard/${sessions[0].id}`} replace />;

  const session = sessions[index];
  const open = (offset) => {
    const next = sessions[index + offset];
    return next && (() => navigate(`/dashboard/${next.id}`));
  };

  return (
    <div className="container">
      <Header session={session} onPrevious={open(-1)} onNext={open(1)} />
      <main className="grid-layout">
        <div className="grid-item-heart">
          <HeartTrace bpm={session.avg_bpm} />
        </div>
        <div className="grid-item-qrs">
          <ReadingCard
            title="Blood pressure"
            value={`${session.avg_systole}/${session.avg_diastole}`}
            unit="mmHg"
            note="Systolic over diastolic, averaged over the session."
          />
        </div>
        <div className="grid-item">
          <ReadingCard
            title="RR interval"
            value={session.avg_rr_interval}
            unit="ms"
            note="Time between one heartbeat and the next. 600 to 1000 ms is a resting rate of 60 to 100 beats a minute."
          />
        </div>
        <div className="grid-item">
          <ReadingCard
            title="Heart rate variability (RMSSD)"
            value={session.avg_rmssd}
            unit="ms"
            note="How much the time between heartbeats changes from one beat to the next."
          />
        </div>
        <div className="grid-item-red">
          <ReadingCard
            title="Average heart rate"
            value={session.avg_bpm}
            unit="BPM"
            note="Averaged over the session."
          />
        </div>
        <div className="grid-item">
          <PressureGauge systole={session.avg_systole} diastole={session.avg_diastole} />
        </div>
      </main>
    </div>
  );
}
