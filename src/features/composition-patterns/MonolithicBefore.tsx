/**
 * ❌ BEFORE: One monolithic function that mixes calculations, actions, and formatting.
 * Every consumer gets ALL or NOTHING. You can't reuse just the OEE math.
 * Adding features makes it bigger and every change forces retesting everything.
 */

import { useAppStore } from '@core/store/app-store';
import type { ProductionLine } from './production-primitives';
import { LINES } from './production-primitives';

// ── The monolithic "global function" ────────────────────────────────
// Calculations, alerts, formatting, role-checks — all in one blob.

function processProductionData(lines: ProductionLine[], userRole: string) {
  const thresholds = { critical: 30, warning: 60, good: 80 };

  const lineResults = lines.map((line) => {
    // calculation
    const availability = line.shiftHours > 0
      ? ((line.shiftHours * 60 - line.downtimeMinutes) / (line.shiftHours * 60)) * 100 : 0;
    const performance = line.target > 0 ? (line.output / line.target) * 100 : 0;
    const quality = line.output > 0 ? ((line.output - line.defects) / line.output) * 100 : 0;
    const oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;

    // classification
    const status = oee >= thresholds.good ? 'excellent'
      : oee >= thresholds.warning ? 'good'
      : oee >= thresholds.critical ? 'warning' : 'critical';

    // alert generation (mixed in with math)
    const alerts: string[] = [];
    if (oee < thresholds.critical) alerts.push(`🚨 ${line.name} OEE critically low (${oee.toFixed(1)}%)`);
    if (line.downtimeMinutes > 60) alerts.push(`⏱️ ${line.name} downtime ${line.downtimeMinutes}min`);
    if (quality < 95) alerts.push(`⚠️ ${line.name} quality ${quality.toFixed(1)}%`);
    // role-coupled logic baked in
    if (userRole === 'admin' && line.defects > 15) alerts.push(`🔐 [Admin] ${line.name} defects (${line.defects}) over limit`);

    return { ...line, availability, performance, quality, oee, status, alerts };
  });

  const totalOutput = lines.reduce((s, l) => s + l.output, 0);
  const agg = {
    oee:          lineResults.reduce((s, r) => s + r.oee, 0) / lineResults.length,
    quality:      lineResults.reduce((s, r) => s + r.quality, 0) / lineResults.length,
    availability: lineResults.reduce((s, r) => s + r.availability, 0) / lineResults.length,
  };
  const allAlerts = lineResults.flatMap((r) => r.alerts);
  const wellCount = lineResults.filter((r) => r.status === 'excellent' || r.status === 'good').length;

  return { lineResults, totalOutput, agg, allAlerts, wellCount };
}

// ── Component that consumes ALL of it ───────────────────────────────

export function MonolithicBefore() {
  const userRole = useAppStore((s) => s.user.role);

  // ALL or NOTHING — can't just get OEE without the alerts, role logic, etc.
  const { lineResults, totalOutput, agg, allAlerts, wellCount } = processProductionData(LINES, userRole);

  return (
    <div className="composition-example">
      <div className="example-header example-header--before">
        <h1>❌ Before: Monolithic Global Function</h1>
        <p className="example-subtitle">
          One <code>processProductionData()</code> — calculations, alerts, role-checks, formatting all
          tangled. Every consumer takes all or nothing. Every change retests everything.
        </p>
      </div>

      <div className="production-summary" data-testid="monolithic-summary">
        <h2>Production Summary</h2>
        <p className="summary-text">
          {wellCount}/{LINES.length} lines performing well · Overall OEE: {agg.oee.toFixed(1)}%
        </p>
      </div>

      <div className="kpi-grid">
        <KPI label="Total Output" value={totalOutput.toLocaleString()} testId="monolithic-total-output" />
        <KPI label="Overall OEE" value={`${agg.oee.toFixed(1)}%`} testId="monolithic-oee" />
        <KPI label="Quality Rate" value={`${agg.quality.toFixed(1)}%`} testId="monolithic-quality" />
        <KPI label="Availability" value={`${agg.availability.toFixed(1)}%`} testId="monolithic-availability" />
      </div>

      <section className="production-lines-section">
        <h2>Line Details</h2>
        <table className="status-table" data-testid="monolithic-table">
          <thead>
            <tr><th>Line</th><th>OEE</th><th>Availability</th><th>Performance</th><th>Quality</th><th>Status</th></tr>
          </thead>
          <tbody>
            {lineResults.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.oee.toFixed(1)}%</td>
                <td>{r.availability.toFixed(1)}%</td>
                <td>{r.performance.toFixed(1)}%</td>
                <td>{r.quality.toFixed(1)}%</td>
                <td><span className={`status-badge status--${r.status}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {allAlerts.length > 0 && (
        <section className="alerts-section">
          <h2>Alerts ({allAlerts.length})</h2>
          <ul className="alert-list" data-testid="monolithic-alerts">
            {allAlerts.map((a, i) => <li key={i} className="alert-item card">{a}</li>)}
          </ul>
        </section>
      )}

      <div className="grokking-callout grokking-callout--problem">
        <h3>Problem (Grokking Simplicity)</h3>
        <p>
          <code>processProductionData()</code> mixes <strong>calculations</strong> (OEE math),{' '}
          <strong>actions</strong> (role-based alerts), and <strong>data formatting</strong> into one function.
          A component that only needs OEE numbers still pulls in alert generation and role logic.
          As the function grows in features, every consumer pays the cost of retesting.
        </p>
      </div>
    </div>
  );
}

function KPI({ label, value, testId }: { label: string; value: string; testId: string }) {
  return (
    <div className="kpi-card card">
      <div className="kpi-value" data-testid={testId}>{value}</div>
      <div className="kpi-label">{label}</div>
    </div>
  );
}
