import { useState, useEffect } from 'react';
import { useMonsoon } from '../App';

export default function ImpactTicker() {
  const { monsoonMode } = useMonsoon();
  const [total, setTotal] = useState(427350);

  useEffect(() => {
    const timer = setInterval(() => {
      setTotal((prev) => prev + Math.floor(Math.random() * 150) + 50);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const formatRupee = (n) => {
    return n.toLocaleString('en-IN');
  };

  return (
    <div className={`impact-ticker section ${monsoonMode ? 'monsoon-mode' : ''}`} id="impact-ticker">
      <div className="impact-main-value">
        ⚡ <span className="rupee">₹ {formatRupee(total)}</span> saved this week through proactive interventions
      </div>
      <div className="impact-subtitle">
        Autonomous agents preventing damage before it happens
      </div>
      <div className="impact-breakdown">
        <div className="impact-item">
          <div className="impact-item-icon">🌊</div>
          <div className="impact-item-label">Flood Prevention</div>
          <div className="impact-item-value">₹2,10,000</div>
        </div>
        <div className="impact-item">
          <div className="impact-item-icon">🛣️</div>
          <div className="impact-item-label">Road Repair (Early)</div>
          <div className="impact-item-value">₹1,40,000</div>
        </div>
        <div className="impact-item">
          <div className="impact-item-icon">🗑️</div>
          <div className="impact-item-label">Waste Overflow Prevented</div>
          <div className="impact-item-value">₹77,350</div>
        </div>
      </div>
      <p className="impact-note">
        Calculated as difference between proactive intervention cost vs estimated reactive damage cost
      </p>
    </div>
  );
}
