import { useState, useCallback } from 'react';
import { scenarios } from '../data/scenarios';

function ScenarioTimeline({ scenario, visibleSteps, completed }) {
  return (
    <div className="scenario-timeline">
      {scenario.steps.map((step, i) => (
        i < visibleSteps ? (
          <div
            key={i}
            className={`timeline-step visible ${step.type === 'action' ? 'action-step' : ''}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <span className="timeline-step-icon">
              {step.type === 'action' ? '⚡' : '✅'}
            </span>
            <div>
              <div className="timeline-step-agent">[{step.agent}]</div>
              <div className="timeline-step-text">{step.text}</div>
            </div>
          </div>
        ) : null
      ))}

      {visibleSteps > 0 && (
        <div className="scenario-progress">
          <div
            className="scenario-progress-bar"
            style={{ width: `${(visibleSteps / scenario.steps.length) * 100}%` }}
          />
        </div>
      )}

      {completed && scenario.id === 'garbage' && scenario.anomalyWidget && (
        <div className="anomaly-widget">
          <div className="anomaly-title">⚠️ Time-Aware Anomaly Detection</div>
          <div className="anomaly-bars">
            <div className="anomaly-bar">
              <div className="anomaly-bar-label">Normal ({scenario.anomalyWidget.time})</div>
              <div className="anomaly-bar-value normal">{scenario.anomalyWidget.normal}</div>
            </div>
            <div className="anomaly-bar">
              <div className="anomaly-bar-label">Actual</div>
              <div className="anomaly-bar-value anomalous">{scenario.anomalyWidget.actual}</div>
            </div>
            <div className="anomaly-bar">
              <div className="anomaly-bar-label">Anomaly Score</div>
              <div className="anomaly-bar-value anomalous">{scenario.anomalyWidget.score}</div>
            </div>
          </div>
          <div className="anomaly-note">{scenario.anomalyWidget.note}</div>
        </div>
      )}

      {completed && (
        <div className="scenario-savings">
          💰 {scenario.savings}
        </div>
      )}
    </div>
  );
}

function ScenarioCard({ scenario }) {
  const [running, setRunning] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [completed, setCompleted] = useState(false);

  const triggerScenario = useCallback(() => {
    if (running) return;
    setRunning(true);
    setVisibleSteps(0);
    setCompleted(false);

    const totalSteps = scenario.steps.length;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setVisibleSteps(step);
      if (step >= totalSteps) {
        clearInterval(timer);
        setCompleted(true);
        setRunning(false);
      }
    }, 1500);
  }, [running, scenario]);

  const resetScenario = () => {
    setVisibleSteps(0);
    setCompleted(false);
    setRunning(false);
  };

  return (
    <div className="scenario-card" id={`scenario-${scenario.id}`}>
      <div className="scenario-icon">{scenario.icon}</div>
      <h3 className="scenario-title">{scenario.title}</h3>
      <p className="scenario-subtitle">{scenario.subtitle}</p>

      {!running && visibleSteps === 0 && (
        <button
          className="scenario-trigger-btn"
          onClick={triggerScenario}
          id={`scenario-trigger-${scenario.id}`}
        >
          ▶ Trigger Scenario
        </button>
      )}

      {running && (
        <button className="scenario-trigger-btn" disabled>
          ⏳ Running...
        </button>
      )}

      <ScenarioTimeline
        scenario={scenario}
        visibleSteps={visibleSteps}
        completed={completed}
      />

      {completed && (
        <button className="scenario-reset-btn" onClick={resetScenario}>
          ↺ Reset & Run Again
        </button>
      )}
    </div>
  );
}

export default function Scenarios() {
  return (
    <div className="section" id="scenarios">
      <h2 className="section-header">
        <span>🎯</span> Live Scenario Simulator — Watch UrbanNerve agents act autonomously
      </h2>
      <div className="scenarios-grid">
        {scenarios.map((s) => (
          <ScenarioCard key={s.id} scenario={s} />
        ))}
      </div>
    </div>
  );
}
