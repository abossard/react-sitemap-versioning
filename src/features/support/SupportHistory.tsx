export function SupportHistory() {
  const resolvedCases = [
    {
      id: 'SUP-101',
      subject: 'Motor Bearing Replacement',
      resolvedDate: '2024-01-10',
      resolutionTime: '2 days',
      satisfaction: 5,
    },
    {
      id: 'SUP-102',
      subject: 'Hydraulic Fluid Leak Repair',
      resolvedDate: '2024-01-09',
      resolutionTime: '1 day',
      satisfaction: 4,
    },
    {
      id: 'SUP-103',
      subject: 'Electrical Panel Rewiring',
      resolvedDate: '2024-01-08',
      resolutionTime: '4 days',
      satisfaction: 5,
    },
    {
      id: 'SUP-104',
      subject: 'Production Line Calibration',
      resolvedDate: '2024-01-05',
      resolutionTime: '3 days',
      satisfaction: 4,
    },
    {
      id: 'SUP-105',
      subject: 'Safety Interlock System Update',
      resolvedDate: '2024-01-03',
      resolutionTime: '2 days',
      satisfaction: 5,
    },
    {
      id: 'SUP-106',
      subject: 'Dust Collection System Maintenance',
      resolvedDate: '2024-01-01',
      resolutionTime: '1 day',
      satisfaction: 3,
    },
  ];

  const renderStars = (rating: number) => {
    return (
      <span className="satisfaction-rating">
        {'★'.repeat(rating)}
        {'☆'.repeat(5 - rating)}
      </span>
    );
  };

  return (
    <div className="support-history">
      <h1>Case History</h1>
      <p className="subtitle">Resolved support cases from the past 30 days</p>

      <table className="history-table">
        <thead>
          <tr>
            <th>Case #</th>
            <th>Subject</th>
            <th>Resolved Date</th>
            <th>Resolution Time</th>
            <th>Satisfaction</th>
          </tr>
        </thead>
        <tbody>
          {resolvedCases.map((caseItem) => (
            <tr key={caseItem.id}>
              <td className="case-id">{caseItem.id}</td>
              <td className="case-subject">{caseItem.subject}</td>
              <td className="resolved-date">{caseItem.resolvedDate}</td>
              <td className="resolution-time">{caseItem.resolutionTime}</td>
              <td className="satisfaction">{renderStars(caseItem.satisfaction)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
