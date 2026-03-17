export function SupportActiveV1() {
  const cases = [
    {
      id: 'SUP-001',
      subject: 'Hydraulic Press Pressure Loss',
      priority: 'critical',
      machine: 'HPX-2000 Hydraulic Press',
      status: 'In Progress',
      created: '2024-01-15',
      assignee: 'John Martinez',
    },
    {
      id: 'SUP-002',
      subject: 'CNC Spindle Alignment Issue',
      priority: 'high',
      machine: 'HAAS VF-4 CNC Mill',
      status: 'Open',
      created: '2024-01-16',
      assignee: 'Sarah Chen',
    },
    {
      id: 'SUP-003',
      subject: 'Conveyor Belt Jamming',
      priority: 'high',
      machine: 'Dorman Conveyor System',
      status: 'Awaiting Parts',
      created: '2024-01-14',
      assignee: 'Mike Thompson',
    },
    {
      id: 'SUP-004',
      subject: 'Temperature Sensor Malfunction',
      priority: 'medium',
      machine: 'Furnace Unit FX-500',
      status: 'In Progress',
      created: '2024-01-17',
      assignee: 'Emma Rodriguez',
    },
    {
      id: 'SUP-005',
      subject: 'Robotic Arm Communication Error',
      priority: 'critical',
      machine: 'KUKA KR 360 Robot',
      status: 'Escalated',
      created: '2024-01-13',
      assignee: 'David Park',
    },
    {
      id: 'SUP-006',
      subject: 'Pump Seal Leakage',
      priority: 'medium',
      machine: 'Grundfos Industrial Pump',
      status: 'Open',
      created: '2024-01-18',
      assignee: 'Lisa Anderson',
    },
    {
      id: 'SUP-007',
      subject: 'PLC Software Update Issue',
      priority: 'high',
      machine: 'Siemens S7-1200 PLC',
      status: 'Open',
      created: '2024-01-12',
      assignee: 'Robert Singh',
    },
    {
      id: 'SUP-008',
      subject: 'Vibration Analysis Sensor Calibration',
      priority: 'medium',
      machine: 'Predictive Maintenance System',
      status: 'Awaiting Parts',
      created: '2024-01-16',
      assignee: 'Jessica Lee',
    },
  ];

  const statusCounts = {
    open: cases.filter((c) => c.status === 'Open').length,
    inProgress: cases.filter((c) => c.status === 'In Progress').length,
    awaitingParts: cases.filter((c) => c.status === 'Awaiting Parts').length,
    escalated: cases.filter((c) => c.status === 'Escalated').length,
  };

  const getPriorityClass = (priority: string) => {
    return `priority--${priority}`;
  };

  return (
    <div className="support-active-v1">
      <h1>Active Support Cases</h1>

      <div className="cases-summary">
        <div className="summary-stat">
          <span className="stat-value">{statusCounts.open}</span>
          <span className="stat-label">Open</span>
        </div>
        <div className="summary-stat">
          <span className="stat-value">{statusCounts.inProgress}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="summary-stat">
          <span className="stat-value">{statusCounts.awaitingParts}</span>
          <span className="stat-label">Awaiting Parts</span>
        </div>
        <div className="summary-stat">
          <span className="stat-value">{statusCounts.escalated}</span>
          <span className="stat-label">Escalated</span>
        </div>
      </div>

      <table className="cases-table">
        <thead>
          <tr>
            <th>Case #</th>
            <th>Subject</th>
            <th>Priority</th>
            <th>Machine</th>
            <th>Status</th>
            <th>Created</th>
            <th>Assignee</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((caseItem) => (
            <tr key={caseItem.id}>
              <td className="case-id">{caseItem.id}</td>
              <td className="case-subject">{caseItem.subject}</td>
              <td>
                <span className={`priority-badge ${getPriorityClass(caseItem.priority)}`}>
                  {caseItem.priority.charAt(0).toUpperCase() + caseItem.priority.slice(1)}
                </span>
              </td>
              <td className="machine-name">{caseItem.machine}</td>
              <td className="status">{caseItem.status}</td>
              <td className="created-date">{caseItem.created}</td>
              <td className="assignee">{caseItem.assignee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
