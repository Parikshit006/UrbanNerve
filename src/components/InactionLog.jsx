import { inactionLogs } from '../data/inactionLog';

export default function InactionLog() {
  return (
    <div className="section" id="inaction-log">
      <h2 className="section-header">
        <span>⚠️</span> Inaction Log — Publicly Auditable | Issues detected but not resolved by field crews
      </h2>
      <div className="inaction-section">
        <table className="inaction-table">
          <thead>
            <tr>
              <th>Issue</th>
              <th>Detected</th>
              <th>Assigned To</th>
              <th>SLA Breached By</th>
              <th>Status</th>
              <th>Agent</th>
            </tr>
          </thead>
          <tbody>
            {inactionLogs.map((log, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600, color: '#fff' }}>{log.issue}</td>
                <td>{log.detected}</td>
                <td>{log.assignedTo}</td>
                <td className="inaction-sla">{log.slaBreach}</td>
                <td>
                  <span className={`inaction-status ${log.status.toLowerCase()}`}>
                    {log.statusIcon} {log.status}
                  </span>
                </td>
                <td style={{ color: '#00d4aa', fontWeight: 600 }}>🤖 {log.agent}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="inaction-footer">
          📋 This log is publicly accessible. SLA breaches are auto-reported to the Ward Commissioner.
        </div>
      </div>
    </div>
  );
}
