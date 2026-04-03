import { useState } from 'react';

const alertDots = [
  {
    id: 'ward7',
    x: 180, y: 160,
    color: '#ef4444',
    label: 'Ward 7',
    popup: 'Pothole cluster — WO-2041 dispatched — PWD crew ETA 22 mins',
  },
  {
    id: 'ward14',
    x: 340, y: 100,
    color: '#ef4444',
    label: 'Ward 14',
    popup: 'Drain stress 71% — FloodGuard monitoring — pump crew on standby',
  },
  {
    id: 'fcroad',
    x: 250, y: 200,
    color: '#f59e0b',
    label: 'FC Road',
    popup: 'Traffic congestion — signal timing adjusted — WasteFlow rerouted GT-04',
  },
  {
    id: 'sector12',
    x: 400, y: 220,
    color: '#f59e0b',
    label: 'Sector 12',
    popup: '4 bins at 80%+ — WasteFlow dispatched — overflow preempted',
  },
];

const wardPaths = [
  { id: 'w1', d: 'M60,40 L150,30 L170,80 L130,120 L70,100 Z', ward: 1, color: '#00d4aa' },
  { id: 'w5', d: 'M150,30 L280,25 L300,70 L270,110 L170,80 Z', ward: 5, color: '#00d4aa' },
  { id: 'w7', d: 'M70,100 L130,120 L160,190 L120,230 L50,180 Z', ward: 7, color: '#ef4444' },
  { id: 'w11', d: 'M130,120 L270,110 L290,180 L240,220 L160,190 Z', ward: 11, color: '#f59e0b' },
  { id: 'w12', d: 'M290,180 L430,170 L450,240 L380,270 L240,220 Z', ward: 12, color: '#00d4aa' },
  { id: 'w14', d: 'M300,70 L440,60 L460,130 L430,170 L290,180 L270,110 Z', ward: 14, color: '#ef4444' },
  { id: 'w19', d: 'M120,230 L240,220 L380,270 L360,330 L200,340 L90,300 Z', ward: 19, color: '#00d4aa' },
  { id: 'w3', d: 'M440,60 L540,55 L550,140 L460,130 Z', ward: 3, color: '#00d4aa' },
  { id: 'w6', d: 'M450,240 L550,140 L570,240 L540,300 Z', ward: 6, color: '#00d4aa' },
  { id: 'w9', d: 'M50,180 L120,230 L90,300 L30,260 Z', ward: 9, color: '#00d4aa' },
];

export default function MapSection() {
  const [activePopup, setActivePopup] = useState(null);

  return (
    <div className="map-container" id="pune-map">
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '14px',
        letterSpacing: '1px',
        marginBottom: '12px',
      }}>
        📍 Pune Ward Map — Live Alerts
      </h3>
      <svg viewBox="0 0 600 360" className="pune-map-svg">
        <defs>
          <filter id="glow-red">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-amber">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="grid-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,212,170,0.06)" strokeWidth="0.5"/>
          </pattern>
        </defs>

        {/* Background grid */}
        <rect width="600" height="360" fill="url(#grid-pattern)" />

        {/* Ward polygons */}
        {wardPaths.map((w) => (
          <g key={w.id}>
            <path
              d={w.d}
              fill={`${w.color}18`}
              stroke={`${w.color}60`}
              strokeWidth="1.5"
              style={{ transition: 'all 0.3s ease' }}
            />
            <text
              x={w.d.match(/M(\d+),(\d+)/)?.[0] ? 
                  (() => {
                    const coords = w.d.match(/\d+/g).map(Number);
                    const xs = coords.filter((_, i) => i % 2 === 0);
                    const ys = coords.filter((_, i) => i % 2 === 1);
                    return xs.reduce((a, b) => a + b, 0) / xs.length;
                  })() : 0
              }
              y={w.d.match(/M(\d+),(\d+)/)?.[0] ? 
                  (() => {
                    const coords = w.d.match(/\d+/g).map(Number);
                    const ys = coords.filter((_, i) => i % 2 === 1);
                    return ys.reduce((a, b) => a + b, 0) / ys.length;
                  })() : 0
              }
              fill={`${w.color}90`}
              fontSize="11"
              fontFamily="'Orbitron', monospace"
              textAnchor="middle"
              dominantBaseline="middle"
              fontWeight="700"
            >
              W{w.ward}
            </text>
          </g>
        ))}

        {/* Alert dots */}
        {alertDots.map((dot) => (
          <g
            key={dot.id}
            className="map-alert-dot"
            onClick={() => setActivePopup(activePopup === dot.id ? null : dot.id)}
            style={{ cursor: 'pointer' }}
          >
            <circle
              className="outer"
              cx={dot.x} cy={dot.y} r="12"
              fill="none"
              stroke={dot.color}
              strokeWidth="2"
              opacity="0.5"
              filter={dot.color === '#ef4444' ? 'url(#glow-red)' : 'url(#glow-amber)'}
            />
            <circle
              cx={dot.x} cy={dot.y} r="5"
              fill={dot.color}
              filter={dot.color === '#ef4444' ? 'url(#glow-red)' : 'url(#glow-amber)'}
            />
            <text
              x={dot.x} y={dot.y - 18}
              fill={dot.color}
              fontSize="9"
              fontFamily="'Space Mono', monospace"
              textAnchor="middle"
              fontWeight="700"
            >
              {dot.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Popups */}
      {activePopup && (() => {
        const dot = alertDots.find(d => d.id === activePopup);
        return (
          <div
            className="map-popup"
            style={{
              left: Math.min(dot.x * 0.85, 320),
              top: Math.min(dot.y * 0.85 + 80, 340),
            }}
          >
            <button className="map-popup-close" onClick={() => setActivePopup(null)}>✕</button>
            <strong style={{ color: dot.color }}>{dot.label}</strong>
            <p style={{ marginTop: '6px' }}>{dot.popup}</p>
          </div>
        );
      })()}

      <div className="map-legend">
        <span className="map-legend-item">🔴 Critical</span>
        <span className="map-legend-item">🟡 Warning</span>
        <span className="map-legend-item">🟢 Healthy</span>
      </div>
    </div>
  );
}
