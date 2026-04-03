import { useState } from 'react';
import { workOrders } from '../data/workOrders';

function WorkOrderModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div className="modal-overlay" onClick={onClose} id="wo-modal">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{order.modal.title}</h3>
        <div className="modal-body">{order.modal.content}</div>
        <div className="modal-footer">
          <button className="modal-btn override" onClick={onClose}>Override</button>
          <button className="modal-btn acknowledge" onClick={onClose}>Acknowledge</button>
          <button className="modal-btn escalate" onClick={onClose}>Escalate</button>
        </div>
      </div>
    </div>
  );
}

export default function WorkOrders() {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const severityIcon = {
    critical: '🔴',
    warning: '🟡',
    resolved: '🟢',
  };

  const statusClass = {
    'DISPATCHED': 'dispatched',
    'IN PROGRESS': 'in-progress',
    'COMPLETED': 'completed',
    'PENDING': 'pending',
  };

  return (
    <div className="work-orders-panel" id="work-orders">
      <h3>⚡ Live Work Orders</h3>
      {workOrders.map((wo) => (
        <div
          key={wo.id}
          className="wo-card"
          onClick={() => setSelectedOrder(wo)}
          id={`wo-${wo.id}`}
        >
          <span className="wo-severity">{severityIcon[wo.severity]}</span>
          <div className="wo-info">
            <div className="wo-id">{wo.id}</div>
            <div className="wo-title">{wo.title}</div>
            <div className="wo-dept">{wo.department}</div>
          </div>
          <div className="wo-right">
            {wo.sla && <div className="wo-sla">⏱️ {wo.sla}</div>}
            <span className={`wo-status ${statusClass[wo.status]}`}>
              {wo.status} {wo.status === 'COMPLETED' ? '✓' : ''}
            </span>
            {wo.extra && <div className="wo-extra">{wo.extra}</div>}
          </div>
        </div>
      ))}
      <WorkOrderModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
}
