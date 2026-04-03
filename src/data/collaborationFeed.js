export const collaborationMessages = [
  { time: '10:42', from: 'FloodGuard', fromIcon: '🌊', fromColor: '#00d4aa', to: 'RoadSense', toIcon: '🛣️', text: 'Rain forecast 94mm in 6h — elevating Ward 7 road priority to CRITICAL' },
  { time: '10:41', from: 'TrafficPulse', fromIcon: '🚦', fromColor: '#eab308', to: 'WasteFlow', toIcon: '🗑️', text: 'FC Road congested — reroute GT-04 via Baner Road immediately' },
  { time: '10:38', from: 'WasteFlow', fromIcon: '🗑️', fromColor: '#a855f7', to: 'FloodGuard', toIcon: '🌊', text: 'Sector 12 bins at 80% Sunday 11pm — check nearby drain stress' },
  { time: '10:36', from: 'FloodGuard', fromIcon: '🌊', fromColor: '#00d4aa', to: 'WasteFlow', toIcon: '🗑️', text: 'Drain near Sector 12 at 55% — combined stress alert: AMBER' },
  { time: '10:33', from: 'RoadSense', fromIcon: '🛣️', fromColor: '#f97316', to: 'FloodGuard', toIcon: '🌊', text: 'Ward 7 cluster confirmed — what is rain risk for this zone?' },
  { time: '10:31', from: 'FloodGuard', fromIcon: '🌊', fromColor: '#00d4aa', to: 'RoadSense', toIcon: '🛣️', text: '91% flood probability — act before rain — cost multiplier 3x if delayed' },
  { time: '10:28', from: 'TrafficPulse', fromIcon: '🚦', fromColor: '#eab308', to: 'RoadSense', toIcon: '🛣️', text: 'Heavy vehicle load on Karve Road — pothole risk elevated' },
  { time: '10:20', from: 'FloodGuard', fromIcon: '🌊', fromColor: '#00d4aa', to: 'All Agents', toIcon: '📡', text: 'MONSOON MODE recommended — IMD 5-day forecast shows 400mm cumulative' },
];

export const monsoonModeMessage = {
  time: 'NOW',
  from: 'FloodGuard',
  fromIcon: '🌊',
  fromColor: '#ef4444',
  to: 'All Agents',
  toIcon: '📡',
  text: '🚨 MONSOON MODE ACTIVATED — all thresholds recalibrated — drain alerts at 60% instead of 80%',
};
