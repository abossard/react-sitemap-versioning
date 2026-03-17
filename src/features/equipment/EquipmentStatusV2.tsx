import type { ReactNode } from 'react';
import './EquipmentStatusV2.css';

interface MachineMetrics {
  id: string;
  name: string;
  status: 'operational' | 'warning' | 'offline' | 'maintenance';
  temperature: number;
  vibration: number;
  power: number;
  location: { row: number; col: number };
}

interface PredictiveIssue {
  machineId: string;
  machineName: string;
  issue: string;
  severity: 'low' | 'medium' | 'high';
  daysUntilFailure: number;
}

const machines: MachineMetrics[] = [
  {
    id: 'cnc-1',
    name: 'CNC Mill #1',
    status: 'operational',
    temperature: 62.3,
    vibration: 2.1,
    power: 8.5,
    location: { row: 0, col: 0 }
  },
  {
    id: 'cnc-2',
    name: 'CNC Mill #2',
    status: 'operational',
    temperature: 58.9,
    vibration: 1.8,
    power: 7.9,
    location: { row: 0, col: 1 }
  },
  {
    id: 'hydraulic-a',
    name: 'Hydraulic Press A',
    status: 'warning',
    temperature: 71.5,
    vibration: 4.2,
    power: 12.3,
    location: { row: 0, col: 2 }
  },
  {
    id: 'laser-cutter',
    name: 'Laser Cutter',
    status: 'operational',
    temperature: 48.2,
    vibration: 0.9,
    power: 5.2,
    location: { row: 1, col: 0 }
  },
  {
    id: 'conveyor',
    name: 'Conveyor System',
    status: 'maintenance',
    temperature: 0,
    vibration: 0,
    power: 0,
    location: { row: 1, col: 1 }
  },
  {
    id: 'packaging',
    name: 'Packaging Line',
    status: 'offline',
    temperature: 0,
    vibration: 0,
    power: 0,
    location: { row: 1, col: 2 }
  }
];

const predictiveIssues: PredictiveIssue[] = [
  {
    machineId: 'hydraulic-a',
    machineName: 'Hydraulic Press A',
    issue: 'Elevated vibration levels detected',
    severity: 'high',
    daysUntilFailure: 3
  },
  {
    machineId: 'cnc-1',
    machineName: 'CNC Mill #1',
    issue: 'Spindle bearing wear pattern emerging',
    severity: 'medium',
    daysUntilFailure: 14
  },
  {
    machineId: 'laser-cutter',
    machineName: 'Laser Cutter',
    issue: 'Lens alignment drift detected',
    severity: 'low',
    daysUntilFailure: 21
  }
];

function getStatusClass(status: MachineMetrics['status']): string {
  const statusMap: Record<MachineMetrics['status'], string> = {
    operational: 'machine-tile-operational',
    warning: 'machine-tile-warning',
    offline: 'machine-tile-offline',
    maintenance: 'machine-tile-maintenance'
  };
  return statusMap[status];
}

function getSeverityClass(severity: PredictiveIssue['severity']): string {
  const severityMap: Record<PredictiveIssue['severity'], string> = {
    low: 'severity-low',
    medium: 'severity-medium',
    high: 'severity-high'
  };
  return severityMap[severity];
}

function FloorPlanTile({ machine }: { machine: MachineMetrics }): ReactNode {
  return (
    <div className={`floor-plan-tile ${getStatusClass(machine.status)}`}>
      <div className={`status-indicator ${machine.status === 'operational' ? 'pulse' : ''}`} />
      <div className="tile-label">{machine.name}</div>
    </div>
  );
}

function MachineMetricsCard({ machine }: { machine: MachineMetrics }): ReactNode {
  const isActive = machine.status === 'operational';
  
  return (
    <div className={`metrics-card ${getStatusClass(machine.status)}`}>
      <div className="metrics-header">
        <h4 className="metrics-title">{machine.name}</h4>
        <div className={`status-dot ${machine.status}`} />
      </div>
      
      <div className="metrics-grid">
        <div className="metric-item">
          <span className="metric-label">Temperature</span>
          <span className={`metric-value ${isActive ? '' : 'inactive'}`}>
            {isActive ? `${machine.temperature}°C` : '—'}
          </span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Vibration</span>
          <span className={`metric-value ${isActive ? '' : 'inactive'}`}>
            {isActive ? `${machine.vibration} g` : '—'}
          </span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Power</span>
          <span className={`metric-value ${isActive ? '' : 'inactive'}`}>
            {isActive ? `${machine.power} kW` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}

export function EquipmentStatusV2(): ReactNode {
  return (
    <div className="equipment-status-v2">
      <div className="v2-header">
        <h1>Machine Status</h1>
        <span className="v2-badge">V2 PREVIEW</span>
        <p className="v2-subtitle">Factory floor layout with real-time metrics</p>
      </div>

      <div className="v2-content">
        <section className="floor-plan-section">
          <h2>Factory Floor Layout</h2>
          <div className="floor-plan-grid">
            {machines.map((machine) => (
              <FloorPlanTile key={machine.id} machine={machine} />
            ))}
          </div>
        </section>

        <section className="metrics-section">
          <h2>Real-Time Metrics</h2>
          <div className="metrics-container">
            {machines.map((machine) => (
              <MachineMetricsCard key={machine.id} machine={machine} />
            ))}
          </div>
        </section>

        <section className="predictive-section">
          <h2>Predictive Maintenance Alerts</h2>
          {predictiveIssues.length > 0 ? (
            <div className="alerts-list">
              {predictiveIssues.map((issue, index) => (
                <div key={index} className={`alert-item ${getSeverityClass(issue.severity)}`}>
                  <div className="alert-header">
                    <span className={`severity-badge ${issue.severity}`}>
                      {issue.severity.toUpperCase()}
                    </span>
                    <h4 className="alert-machine">{issue.machineName}</h4>
                  </div>
                  <p className="alert-issue">{issue.issue}</p>
                  <p className="alert-timeline">
                    Predicted failure in <strong>{issue.daysUntilFailure} days</strong>
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-alerts">All systems operating within normal parameters</p>
          )}
        </section>
      </div>
    </div>
  );
}
