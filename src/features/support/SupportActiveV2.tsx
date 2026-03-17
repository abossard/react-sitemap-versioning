export function SupportActiveV2() {
  const cases = [
    {
      id: 'SUP-001',
      subject: 'Hydraulic Press Pressure Loss',
      priority: 'critical',
      machine: 'HPX-2000 Hydraulic Press',
      status: 'In Progress',
      created: '2024-01-15',
      assignee: 'John Martinez',
      avatar: 'JM',
    },
    {
      id: 'SUP-002',
      subject: 'CNC Spindle Alignment Issue',
      priority: 'high',
      machine: 'HAAS VF-4 CNC Mill',
      status: 'Open',
      created: '2024-01-16',
      assignee: 'Sarah Chen',
      avatar: 'SC',
    },
    {
      id: 'SUP-003',
      subject: 'Conveyor Belt Jamming',
      priority: 'high',
      machine: 'Dorman Conveyor System',
      status: 'Awaiting Parts',
      created: '2024-01-14',
      assignee: 'Mike Thompson',
      avatar: 'MT',
    },
    {
      id: 'SUP-004',
      subject: 'Temperature Sensor Malfunction',
      priority: 'medium',
      machine: 'Furnace Unit FX-500',
      status: 'In Progress',
      created: '2024-01-17',
      assignee: 'Emma Rodriguez',
      avatar: 'ER',
    },
    {
      id: 'SUP-005',
      subject: 'Robotic Arm Communication Error',
      priority: 'critical',
      machine: 'KUKA KR 360 Robot',
      status: 'Open',
      created: '2024-01-13',
      assignee: 'David Park',
      avatar: 'DP',
    },
    {
      id: 'SUP-006',
      subject: 'Pump Seal Leakage',
      priority: 'medium',
      machine: 'Grundfos Industrial Pump',
      status: 'Resolved',
      created: '2024-01-18',
      assignee: 'Lisa Anderson',
      avatar: 'LA',
    },
    {
      id: 'SUP-007',
      subject: 'PLC Software Update Issue',
      priority: 'high',
      machine: 'Siemens S7-1200 PLC',
      status: 'Open',
      created: '2024-01-12',
      assignee: 'Robert Singh',
      avatar: 'RS',
    },
    {
      id: 'SUP-008',
      subject: 'Vibration Analysis Sensor Calibration',
      priority: 'medium',
      machine: 'Predictive Maintenance System',
      status: 'Awaiting Parts',
      created: '2024-01-16',
      assignee: 'Jessica Lee',
      avatar: 'JL',
    },
  ];

  const columns = ['Open', 'In Progress', 'Awaiting Parts', 'Resolved'];

  const getCasesByStatus = (status: string) => {
    return cases.filter((c) => c.status === status);
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      critical: '#d32f2f',
      high: '#f57c00',
      medium: '#fbc02d',
      low: '#388e3c',
    };
    return colors[priority] || '#999';
  };

  return (
    <div className="support-active-v2">
      <div className="header">
        <h1>Active Cases</h1>
        <span className="preview-badge">V2 PREVIEW</span>
      </div>

      <div className="kanban-board">
        {columns.map((status) => (
          <div key={status} className="kanban-column">
            <div className="column-header">
              <h2>{status}</h2>
              <span className="column-count">{getCasesByStatus(status).length}</span>
            </div>
            <div className="column-cards">
              {getCasesByStatus(status).map((caseItem) => (
                <div key={caseItem.id} className="kanban-card">
                  <div className="card-header">
                    <span className="case-id">{caseItem.id}</span>
                    <div
                      className="priority-indicator"
                      style={{ backgroundColor: getPriorityColor(caseItem.priority) }}
                    />
                  </div>
                  <h3 className="card-subject">{caseItem.subject}</h3>
                  <p className="card-machine">{caseItem.machine}</p>
                  <div className="card-footer">
                    <span className="priority-chip">{caseItem.priority}</span>
                    <div className="avatar">{caseItem.avatar}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
