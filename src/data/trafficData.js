export const signalStatus = [
  { road: 'FC Road', status: 'CONGESTED', statusColor: 'red', action: 'Green phase extended +45 sec', updated: '1 min ago' },
  { road: 'JM Road', status: 'CLEAR', statusColor: 'green', action: 'No action needed', updated: '3 mins ago' },
  { road: 'Baner Road', status: 'MODERATE', statusColor: 'amber', action: 'Monitoring elevated', updated: '2 mins ago' },
  { road: 'Karve Road', status: 'MODERATE', statusColor: 'amber', action: 'WasteFlow truck rerouted here', updated: '4 mins ago' },
  { road: 'Shivajinagar', status: 'INCIDENT', statusColor: 'red', action: 'Alternate route pushed to 1,240 vehicles', updated: '6 mins ago' },
];

export const congestionData = [
  { road: 'FC Road', percent: 84, color: '#ef4444' },
  { road: 'Shivajinagar', percent: 79, color: '#ef4444' },
  { road: 'Baner Road', percent: 52, color: '#f59e0b' },
  { road: 'Karve Road', percent: 48, color: '#f59e0b' },
  { road: 'JM Road', percent: 12, color: '#00d4aa' },
];

export const crossAgentActions = [
  {
    text: 'Notified WasteFlow: FC Road blocked — GT-04 rerouted via Baner',
    time: '4 mins ago',
    targetAgent: 'WasteFlow',
    targetIcon: '🗑️',
  },
  {
    text: 'Notified RoadSense: Karve Road traffic spike — pothole risk elevated due to heavy vehicle load',
    time: '8 mins ago',
    targetAgent: 'RoadSense',
    targetIcon: '🛣️',
  },
];
