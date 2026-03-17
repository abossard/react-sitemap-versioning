import './AnalyticsQuality.css';

interface QualityKPI {
  label: string;
  value: string;
  status?: 'excellent' | 'good' | 'warning' | 'critical';
}

const qualityKPIs: QualityKPI[] = [
  { label: 'First Pass Yield', value: '97.8%', status: 'excellent' },
  { label: 'Defect Rate', value: '0.3%', status: 'excellent' },
  { label: 'Customer Returns', value: '12', status: 'good' },
  { label: 'Audit Score', value: 'A+', status: 'excellent' },
];

interface QualityIssue {
  id: string;
  batch: string;
  issueType: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  resolution: string;
}

const qualityIssues: QualityIssue[] = [
  {
    id: '1',
    batch: 'BATCH-2024-089',
    issueType: 'Surface Defect',
    severity: 'high',
    resolution: 'Line maintenance scheduled',
  },
  {
    id: '2',
    batch: 'BATCH-2024-088',
    issueType: 'Dimensional Out of Spec',
    severity: 'medium',
    resolution: 'Tool calibration performed',
  },
  {
    id: '3',
    batch: 'BATCH-2024-087',
    issueType: 'Assembly Misalignment',
    severity: 'high',
    resolution: 'Rework completed',
  },
  {
    id: '4',
    batch: 'BATCH-2024-086',
    issueType: 'Color Variation',
    severity: 'low',
    resolution: 'Accepted with waiver',
  },
];

function getSeverityColor(severity: QualityIssue['severity']): string {
  const colors: Record<QualityIssue['severity'], string> = {
    critical: '#dc3545',
    high: '#fd7e14',
    medium: '#ffc107',
    low: '#28a745',
  };
  return colors[severity];
}

function getStatusClass(status?: QualityKPI['status']): string {
  const classes: Record<string, string> = {
    excellent: 'kpi__indicator--excellent',
    good: 'kpi__indicator--good',
    warning: 'kpi__indicator--warning',
    critical: 'kpi__indicator--critical',
  };
  return classes[status || 'good'] || '';
}

export function AnalyticsQuality() {
  return (
    <div className="analytics-quality">
      <div className="analytics-quality__header">
        <h1>Quality Control</h1>
      </div>

      <div className="analytics-quality__kpis">
        {qualityKPIs.map((kpi) => (
          <div key={kpi.label} className="kpi">
            <div className={`kpi__indicator ${getStatusClass(kpi.status)}`} />
            <div className="kpi__content">
              <div className="kpi__label">{kpi.label}</div>
              <div className="kpi__value">{kpi.value}</div>
            </div>
          </div>
        ))}
      </div>

      <section className="analytics-quality__section">
        <h2>Recent Quality Issues</h2>
        <div className="issues-list">
          {qualityIssues.map((issue) => (
            <div key={issue.id} className="issue-item">
              <div className="issue-item__header">
                <div className="issue-item__batch">{issue.batch}</div>
                <div
                  className="issue-item__severity"
                  style={{ backgroundColor: getSeverityColor(issue.severity) }}
                >
                  {issue.severity.toUpperCase()}
                </div>
              </div>
              <div className="issue-item__type">{issue.issueType}</div>
              <div className="issue-item__resolution">
                <span className="issue-item__resolution-label">Resolution:</span> {issue.resolution}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
