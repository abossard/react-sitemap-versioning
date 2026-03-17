import type { ReactNode } from 'react';
import './EquipmentStatusV1.css';

interface Machine {
  id: string;
  name: string;
  status: 'operational' | 'warning' | 'offline' | 'maintenance';
  uptime: number;
  currentJob: string;
  lastMaintenance: string;
}

const machines: Machine[] = [
  {
    id: 'cnc-1',
    name: 'CNC Mill #1',
    status: 'operational',
    uptime: 98.5,
    currentJob: 'Aluminum part batch A',
    lastMaintenance: '2024-01-15'
  },
  {
    id: 'cnc-2',
    name: 'CNC Mill #2',
    status: 'operational',
    uptime: 97.2,
    currentJob: 'Steel component cutting',
    lastMaintenance: '2024-01-22'
  },
  {
    id: 'hydraulic-a',
    name: 'Hydraulic Press A',
    status: 'warning',
    uptime: 94.1,
    currentJob: 'Sheet metal forming',
    lastMaintenance: '2024-01-08'
  },
  {
    id: 'laser-cutter',
    name: 'Laser Cutter',
    status: 'operational',
    uptime: 99.1,
    currentJob: 'Acrylic signage',
    lastMaintenance: '2024-01-25'
  },
  {
    id: 'conveyor',
    name: 'Conveyor System',
    status: 'maintenance',
    uptime: 0,
    currentJob: 'Offline for maintenance',
    lastMaintenance: '2024-02-01'
  },
  {
    id: 'packaging',
    name: 'Packaging Line',
    status: 'offline',
    uptime: 0,
    currentJob: 'No active job',
    lastMaintenance: '2024-01-10'
  }
];

function getStatusBadgeClass(status: Machine['status']): string {
  const statusMap: Record<Machine['status'], string> = {
    operational: 'status-badge status-operational',
    warning: 'status-badge status-warning',
    offline: 'status-badge status-offline',
    maintenance: 'status-badge status-maintenance'
  };
  return statusMap[status];
}

function getStatusLabel(status: Machine['status']): string {
  const labels: Record<Machine['status'], string> = {
    operational: 'Operational',
    warning: 'Warning',
    offline: 'Offline',
    maintenance: 'Maintenance'
  };
  return labels[status];
}

function MachineCard({ machine }: { machine: Machine }): ReactNode {
  return (
    <div className="machine-card">
      <div className="machine-header">
        <h3 className="machine-name">{machine.name}</h3>
        <span className={getStatusBadgeClass(machine.status)}>
          {getStatusLabel(machine.status)}
        </span>
      </div>
      
      <div className="machine-details">
        <div className="detail-row">
          <span className="detail-label">Uptime:</span>
          <span className="detail-value">{machine.uptime}%</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Current Job:</span>
          <span className="detail-value">{machine.currentJob}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Last Maintenance:</span>
          <span className="detail-value">{machine.lastMaintenance}</span>
        </div>
      </div>
    </div>
  );
}

export function EquipmentStatusV1(): ReactNode {
  return (
    <div className="equipment-status-v1">
      <div className="status-header">
        <h1>Machine Status Overview</h1>
        <p className="status-subtitle">Real-time monitoring of manufacturing floor equipment</p>
      </div>

      <div className="machine-grid">
        {machines.map((machine) => (
          <MachineCard key={machine.id} machine={machine} />
        ))}
      </div>

      <div className="status-summary">
        <div className="summary-stat">
          <span className="summary-label">Operational</span>
          <span className="summary-value">{machines.filter(m => m.status === 'operational').length}</span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">With Issues</span>
          <span className="summary-value">{machines.filter(m => m.status === 'warning').length}</span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">Offline</span>
          <span className="summary-value">{machines.filter(m => m.status === 'offline' || m.status === 'maintenance').length}</span>
        </div>
      </div>
    </div>
  );
}
