import type { ReactNode } from 'react';
import './EquipmentMaintenance.css';

interface MaintenanceItem {
  id: string;
  date: string;
  machine: string;
  type: 'Preventive' | 'Corrective' | 'Calibration';
  technician: string;
  duration: string;
  status?: 'scheduled' | 'in-progress' | 'completed';
}

const upcomingMaintenance: MaintenanceItem[] = [
  {
    id: 'maint-1',
    date: '2024-02-05',
    machine: 'CNC Mill #1',
    type: 'Preventive',
    technician: 'John Martinez',
    duration: '2.5 hours',
    status: 'scheduled'
  },
  {
    id: 'maint-2',
    date: '2024-02-06',
    machine: 'Hydraulic Press A',
    type: 'Corrective',
    technician: 'Sarah Chen',
    duration: '4 hours',
    status: 'scheduled'
  },
  {
    id: 'maint-3',
    date: '2024-02-07',
    machine: 'Laser Cutter',
    type: 'Calibration',
    technician: 'Marcus Thompson',
    duration: '1.5 hours',
    status: 'scheduled'
  },
  {
    id: 'maint-4',
    date: '2024-02-09',
    machine: 'Conveyor System',
    type: 'Preventive',
    technician: 'Patricia Williams',
    duration: '3 hours',
    status: 'scheduled'
  },
  {
    id: 'maint-5',
    date: '2024-02-12',
    machine: 'CNC Mill #2',
    type: 'Preventive',
    technician: 'John Martinez',
    duration: '2.5 hours',
    status: 'scheduled'
  }
];

const maintenanceHistory: MaintenanceItem[] = [
  {
    id: 'hist-1',
    date: '2024-01-28',
    machine: 'Packaging Line',
    type: 'Preventive',
    technician: 'Patricia Williams',
    duration: '2 hours',
    status: 'completed'
  },
  {
    id: 'hist-2',
    date: '2024-01-22',
    machine: 'Laser Cutter',
    type: 'Preventive',
    technician: 'Marcus Thompson',
    duration: '1.5 hours',
    status: 'completed'
  },
  {
    id: 'hist-3',
    date: '2024-01-18',
    machine: 'Hydraulic Press A',
    type: 'Corrective',
    technician: 'Sarah Chen',
    duration: '5 hours',
    status: 'completed'
  },
  {
    id: 'hist-4',
    date: '2024-01-15',
    machine: 'CNC Mill #1',
    type: 'Calibration',
    technician: 'John Martinez',
    duration: '1 hour',
    status: 'completed'
  }
];

function getTypeClass(type: MaintenanceItem['type']): string {
  const typeMap: Record<MaintenanceItem['type'], string> = {
    Preventive: 'type-preventive',
    Corrective: 'type-corrective',
    Calibration: 'type-calibration'
  };
  return typeMap[type];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  };
  return date.toLocaleDateString('en-US', options);
}

function MaintenanceRow({ item }: { item: MaintenanceItem }): ReactNode {
  return (
    <div className="maintenance-row">
      <div className="row-cell date-cell">
        <span className="date-value">{formatDate(item.date)}</span>
      </div>
      <div className="row-cell machine-cell">
        <span className="machine-value">{item.machine}</span>
      </div>
      <div className="row-cell type-cell">
        <span className={`type-badge ${getTypeClass(item.type)}`}>
          {item.type}
        </span>
      </div>
      <div className="row-cell technician-cell">
        <span className="technician-value">{item.technician}</span>
      </div>
      <div className="row-cell duration-cell">
        <span className="duration-value">{item.duration}</span>
      </div>
    </div>
  );
}

export function EquipmentMaintenance(): ReactNode {
  return (
    <div className="equipment-maintenance">
      <div className="maintenance-header">
        <h1>Maintenance Schedule</h1>
        <p className="maintenance-subtitle">Track preventive and corrective maintenance activities</p>
      </div>

      <section className="upcoming-section">
        <div className="section-header">
          <h2>Upcoming Maintenance</h2>
          <span className="item-count">{upcomingMaintenance.length} scheduled</span>
        </div>

        <div className="maintenance-table">
          <div className="table-header">
            <div className="header-cell date-header">Schedule</div>
            <div className="header-cell machine-header">Machine</div>
            <div className="header-cell type-header">Type</div>
            <div className="header-cell technician-header">Technician</div>
            <div className="header-cell duration-header">Duration</div>
          </div>

          <div className="table-body">
            {upcomingMaintenance.map((item) => (
              <MaintenanceRow key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="history-section">
        <div className="section-header">
          <h2>Maintenance History</h2>
          <span className="item-count">{maintenanceHistory.length} completed</span>
        </div>

        <div className="maintenance-table history-table">
          <div className="table-header">
            <div className="header-cell date-header">Completed</div>
            <div className="header-cell machine-header">Machine</div>
            <div className="header-cell type-header">Type</div>
            <div className="header-cell technician-header">Technician</div>
            <div className="header-cell duration-header">Duration</div>
          </div>

          <div className="table-body">
            {maintenanceHistory.map((item) => (
              <MaintenanceRow key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
