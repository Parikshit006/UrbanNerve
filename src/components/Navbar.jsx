import { useState, useEffect } from 'react';
import { useMonsoon } from '../App';

export default function Navbar() {
  const { monsoonMode, setMonsoonMode } = useMonsoon();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const clock = time.toLocaleTimeString('en-IN', { hour12: false });
  const date = time.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <nav className={`navbar ${monsoonMode ? 'monsoon-active' : ''}`} id="navbar">
      <div className="navbar-brand">
        <img src="/favicon.svg" alt="UrbanNerve" className="navbar-logo-img" />
        <div>
          <div className="navbar-title">URBANNERVE</div>
          <div className="navbar-tagline">Autonomous Urban Intelligence</div>
        </div>
      </div>

      <div className="navbar-center">
        <span className="navbar-location">📍 Pune Municipal Corporation</span>
        <span className="navbar-clock">{clock}</span>
        <span className="navbar-date">{date}</span>
      </div>

      <div className="navbar-right">
        <button
          id="monsoon-toggle"
          className={`monsoon-toggle ${monsoonMode ? 'active' : ''}`}
          onClick={() => setMonsoonMode(!monsoonMode)}
        >
          <span className="monsoon-toggle-dot"></span>
          {monsoonMode ? '🌧️ MONSOON MODE ON' : 'MONSOON MODE'}
        </button>
        <span className="navbar-status">
          🟢 4 Agents Active | 847 Signals Processed Today
        </span>
      </div>
    </nav>
  );
}
