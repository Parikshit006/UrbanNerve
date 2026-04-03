import { signalStatus, congestionData, crossAgentActions } from '../data/trafficData';

export default function TrafficPanel() {
  return (
    <div className="section" id="traffic-panel">
      <h2 className="section-header">
        <span>🚦</span> TrafficPulse Agent — Live Road Intelligence
      </h2>
      <div className="traffic-section">
        <div className="traffic-grid">
          {/* Signal Status Table */}
          <div>
            <table className="traffic-table">
              <thead>
                <tr>
                  <th>Road</th>
                  <th>Status</th>
                  <th>Agent Action</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {signalStatus.map((s, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: '#fff' }}>{s.road}</td>
                    <td>
                      <span className={`traffic-status ${s.statusColor}`}>
                        {s.statusColor === 'red' ? '🔴' : s.statusColor === 'green' ? '🟢' : '🟡'} {s.status}
                      </span>
                    </td>
                    <td>{s.action}</td>
                    <td style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#64748b' }}>{s.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Congestion Bar Chart */}
          <div className="congestion-chart">
            <h4>Congestion Level (%)</h4>
            {congestionData.map((c, i) => (
              <div className="congestion-bar-row" key={i}>
                <span className="congestion-bar-label">{c.road}</span>
                <div className="congestion-bar-track">
                  <div
                    className="congestion-bar-fill"
                    style={{
                      width: `${c.percent}%`,
                      background: `linear-gradient(90deg, ${c.color}80, ${c.color})`,
                    }}
                  />
                </div>
                <span className="congestion-bar-percent" style={{ color: c.color }}>
                  {c.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Agent Actions */}
        <h4 style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: '11px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: '#64748b',
          marginBottom: '12px',
        }}>
          Cross-Agent Actions by TrafficPulse
        </h4>
        <div className="cross-agent-cards">
          {crossAgentActions.map((action, i) => (
            <div className="cross-agent-card" key={i}>
              <div className="cross-agent-header">
                🚦 TrafficPulse → {action.targetIcon} {action.targetAgent}
              </div>
              <div className="cross-agent-text">{action.text}</div>
              <div className="cross-agent-time">{action.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
