import React from 'react';

interface KPIData {
  value: string;
  label: string;
  trend: 'up' | 'down';
  trendPercent: string;
}

interface ProductionEvent {
  id: number;
  timestamp: string;
  message: string;
}

interface ShiftPerformance {
  shift: string;
  progress: number;
}

interface AIInsight {
  id: number;
  insight: string;
}

export const DashboardV2: React.FC = () => {
  const kpis: KPIData[] = [
    { value: '87.3%', label: 'OEE', trend: 'up', trendPercent: '+2.1% vs last week' },
    {
      value: '12,847',
      label: 'Production Output',
      trend: 'up',
      trendPercent: '+5.3% vs last week',
    },
    { value: '2.1', label: 'Downtime (hrs)', trend: 'down', trendPercent: '-1.2% vs last week' },
    { value: '99.2%', label: 'Quality Rate', trend: 'up', trendPercent: '+0.8% vs last week' },
  ];

  const productionEvents: ProductionEvent[] = [
    { id: 1, timestamp: '14:32', message: 'Line 4 completed batch #4523' },
    { id: 2, timestamp: '14:15', message: 'Line 2 efficiency reached 92%' },
    { id: 3, timestamp: '14:08', message: 'Maintenance scheduled for Line 3' },
    { id: 4, timestamp: '13:54', message: 'Quality check passed on batch #4521' },
    { id: 5, timestamp: '13:42', message: 'Line 5 returned to production' },
  ];

  const shiftPerformance: ShiftPerformance[] = [
    { shift: 'Morning (6AM-2PM)', progress: 87 },
    { shift: 'Afternoon (2PM-10PM)', progress: 76 },
    { shift: 'Night (10PM-6AM)', progress: 92 },
  ];

  const aiInsights: AIInsight[] = [
    {
      id: 1,
      insight: 'Line 4 is operating at peak efficiency. Consider replicating its setup on Line 5.',
    },
    {
      id: 2,
      insight:
        'Predicted 15% increase in downtime tomorrow based on maintenance schedules. Plan accordingly.',
    },
    {
      id: 3,
      insight: 'Quality metrics show consistent improvement. Recommend continuing current calibration.',
    },
  ];

  return (
    <main className="dashboard-v2">
      {/* Header with V2 Badge */}
      <header className="dashboard-header-v2">
        <div className="header-content">
          <h1>Production Dashboard v2</h1>
          <p className="subtitle">Real-time Manufacturing Intelligence</p>
        </div>
        <div className="v2-badge">V2 PREVIEW</div>
      </header>

      {/* KPI Grid with Trends */}
      <section className="kpi-grid-v2">
        {kpis.map((kpi, index) => (
          <div key={index} className="kpi-card card">
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-label">{kpi.label}</div>
            <div className={`kpi-trend trend-${kpi.trend}`}>
              <span className="trend-icon">{kpi.trend === 'up' ? '↑' : '↓'}</span>
              <span className="trend-text">{kpi.trendPercent}</span>
            </div>
          </div>
        ))}
      </section>

      <div className="dashboard-grid">
        {/* Live Production Feed */}
        <section className="live-feed-section card">
          <h2>Live Production Feed</h2>
          <ul className="production-events-list">
            {productionEvents.map((event) => (
              <li key={event.id} className="production-event">
                <time className="event-timestamp">{event.timestamp}</time>
                <p className="event-message">{event.message}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Shift Performance */}
        <section className="shift-performance-section card">
          <h2>Shift Performance</h2>
          <div className="shifts-container">
            {shiftPerformance.map((shift, index) => (
              <div key={index} className="shift-item">
                <label className="shift-label">{shift.shift}</label>
                <div className="progress-bar-container">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${shift.progress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{shift.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* AI Insights Section */}
      <section className="ai-insights-section card">
        <h2>AI Insights</h2>
        <ul className="insights-list">
          {aiInsights.map((insight) => (
            <li key={insight.id} className="insight-item">
              <span className="insight-icon">💡</span>
              <p className="insight-text">{insight.insight}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};


