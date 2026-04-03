import { useState } from 'react';
import { agents } from '../data/agents';
import { useMonsoon } from '../App';

function AgentLogDrawer({ logs, isOpen }) {
  return (
    <div className={`agent-log-drawer ${isOpen ? 'open' : ''}`}>
      {logs.map((log, i) => (
        <div className="log-entry" key={i}>
          <span className="log-time">[{log.time}]</span>
          <span className="log-text">{log.text}</span>
        </div>
      ))}
    </div>
  );
}

function AgentCard({ agent }) {
  const [logOpen, setLogOpen] = useState(false);
  const { monsoonMode } = useMonsoon();

  return (
    <div
      className="agent-card"
      id={`agent-${agent.id}`}
      style={{ '--agent-color': agent.color }}
    >
      <div className="agent-card-header">
        <div className="agent-icon">{agent.icon}</div>
        <div>
          <div className="agent-name" style={{ color: agent.color }}>{agent.name}</div>
        </div>
        <div className="agent-status">
          <div className="status-dot"></div>
          <span className="status-label">ACTIVE</span>
        </div>
      </div>
      <div className="agent-last-action">{agent.lastAction}</div>
      <div className="agent-timestamp">🕐 {agent.timestamp}</div>
      <button
        className="agent-view-log"
        onClick={() => setLogOpen(!logOpen)}
        id={`agent-log-toggle-${agent.id}`}
      >
        {logOpen ? '▲ Hide Log' : '▼ View Log'}
      </button>
      <AgentLogDrawer logs={agent.logs} isOpen={logOpen} />
    </div>
  );
}

export default function AgentSidebar() {
  return (
    <aside className="agent-sidebar" id="agent-sidebar">
      <div className="sidebar-title">Autonomous Agents</div>
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </aside>
  );
}
