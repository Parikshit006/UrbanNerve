import { wards } from '../data/wards';
import { useMonsoon } from '../App';

function DonutGauge({ score, color }) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const strokeColor =
    color === 'red' ? '#ef4444' :
    color === 'amber' ? '#f59e0b' :
    '#00d4aa';

  return (
    <div className="donut-container">
      <svg viewBox="0 0 110 110" width="110" height="110">
        <circle
          cx="55" cy="55" r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth="8"
        />
        <circle
          cx="55" cy="55" r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 55 55)"
          style={{
            transition: 'stroke-dashoffset 1s ease',
            filter: `drop-shadow(0 0 6px ${strokeColor}40)`,
          }}
        />
      </svg>
      <div className="donut-score" style={{ color: strokeColor }}>{score}</div>
    </div>
  );
}

export default function CityHealth() {
  const { monsoonMode } = useMonsoon();

  return (
    <div className="section" id="city-health">
      <h2 className="section-header">
        <span>🏥</span> Ward Health Scores — Updated hourly
      </h2>
      <div className="ward-grid">
        {wards.map((ward) => (
          <div
            key={ward.id}
            className={`ward-card ${ward.color === 'red' ? 'critical' : ''} ${ward.color === 'amber' ? 'amber-card' : ''} ${monsoonMode && ward.color === 'red' ? 'monsoon-urgent' : ''}`}
            id={`ward-${ward.id}`}
          >
            <div className="ward-title">Ward {ward.id}</div>
            <DonutGauge score={ward.score} color={ward.color} />
            <span className={`ward-status-label ${ward.color}`}>
              {ward.status}
            </span>
            {ward.agentNote && (
              <div className="ward-agent-note">🤖 {ward.agentNote}</div>
            )}
          </div>
        ))}
      </div>
      <p className="section-note">
        Score drops trigger automatic agent investigation. Ward 14 dropped 16 points in 6 hours.
      </p>
    </div>
  );
}
