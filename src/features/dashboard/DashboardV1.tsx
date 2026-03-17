import React from 'react';

interface KPIData {
  value: string;
  label: string;
}

interface Alert {
  id: number;
  message: string;
}

interface ProductionLine {
  id: number;
  name: string;
  status: 'Running' | 'Idle' | 'Maintenance';
  output: number;
  efficiency: number;
}

export const DashboardV1: React.FC = () => {
  const kpis: KPIData[] = [
    { value: '87.3%', label: 'OEE' },
    { value: '12,847', label: 'Production Output' },
    { value: '2.1', label: 'Downtime (hrs)' },
    { value: '99.2%', label: 'Quality Rate' },
  ];

  const alerts: Alert[] = [
    { id: 1, message: 'Line 3 temperature warning' },
    { id: 2, message: 'Conveyor belt maintenance due' },
    { id: 3, message: 'Quality check failed on batch #4521' },
  ];

  const productionLines: ProductionLine[] = [
    { id: 1, name: 'Line 1', status: 'Running', output: 2543, efficiency: 92 },
    { id: 2, name: 'Line 2', status: 'Running', output: 2891, efficiency: 88 },
    { id: 3, name: 'Line 3', status: 'Maintenance', output: 0, efficiency: 0 },
    { id: 4, name: 'Line 4', status: 'Running', output: 3412, efficiency: 95 },
    { id: 5, name: 'Line 5', status: 'Idle', output: 1001, efficiency: 76 },
  ];

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <h1>Production Dashboard</h1>
      </header>

      {/* KPI Grid */}
      <section className="kpi-grid">
        {kpis.map((kpi, index) => (
          <div key={index} className="kpi-card card">
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-label">{kpi.label}</div>
          </div>
        ))}
      </section>

      {/* Recent Alerts Section */}
      <section className="alerts-section">
        <h2>Recent Alerts</h2>
        <ul className="alert-list">
          {alerts.map((alert) => (
            <li key={alert.id} className="alert-item card">
              {alert.message}
            </li>
          ))}
        </ul>
      </section>

      {/* Production Lines Status Table */}
      <section className="production-lines-section">
        <h2>Production Lines Status</h2>
        <table className="status-table">
          <thead>
            <tr>
              <th>Line</th>
              <th>Status</th>
              <th>Output (units)</th>
              <th>Efficiency (%)</th>
            </tr>
          </thead>
          <tbody>
            {productionLines.map((line) => (
              <tr key={line.id}>
                <td>{line.name}</td>
                <td>
                  <span
                    className={`status-badge status--${line.status.toLowerCase()}`}
                  >
                    {line.status}
                  </span>
                </td>
                <td>{line.output.toLocaleString()}</td>
                <td>{line.efficiency}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};


