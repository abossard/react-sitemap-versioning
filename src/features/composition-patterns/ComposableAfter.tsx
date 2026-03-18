/**
 * ✅ AFTER: Component composes its own functions directly from primitives.
 *
 * Instead of one monolithic processProductionData(), the component imports
 * small pure functions and composes exactly what it needs at the top level.
 * A different component could compose a completely different set of functions
 * from the same primitives — no shared "god function" needed.
 */

import { useAppStore } from '@core/store/app-store';
import {
  type ProductionLine, type OEEMetrics, type HealthStatus, type Alert,
  LINES, calcLineMetrics, calcAggregate, classifyHealth,
  alertsForLine, adminAlerts, DEFAULT_ALERT_THRESHOLDS,
} from './production-primitives';

// ── COMPOSED AT BOOTSTRAP: this component builds its own functions ───
// Each is a direct composition of primitives. No indirection, no wrapper layer.

const THRESHOLDS = { critical: 30, warning: 60, good: 80 };
const ALERT_THRESHOLDS = DEFAULT_ALERT_THRESHOLDS;

/** Compose: line → full view-model for a table row */
const toLineRow = (line: ProductionLine) => {
  const metrics = calcLineMetrics(line);
  const status = classifyHealth(metrics.oee, THRESHOLDS);
  return { line, metrics, status };
};

/** Compose: line → alerts (base operational alerts only) */
const toAlerts = (line: ProductionLine, metrics: OEEMetrics): Alert[] =>
  alertsForLine(line, metrics, ALERT_THRESHOLDS);

/** Compose: line → admin-only alerts (separate concern, separate function) */
const toAdminAlerts = (line: ProductionLine): Alert[] =>
  adminAlerts(line, ALERT_THRESHOLDS.defects);

/** Compose: rows → aggregate KPIs */
const aggregateFrom = (rows: { metrics: OEEMetrics }[]) =>
  calcAggregate(rows.map((r) => r.metrics));

/** Compose: rows → count of healthy lines */
const countHealthy = (rows: { status: HealthStatus }[]) =>
  rows.filter((r) => r.status === 'excellent' || r.status === 'good').length;


// ── COMPONENT ───────────────────────────────────────────────────────

export function ComposableAfter() {
  const userRole = useAppStore((s) => s.user.role);

  // Use the composed functions — each one is a direct combination of primitives
  const rows = LINES.map(toLineRow);
  const agg = aggregateFrom(rows);
  const totalOutput = LINES.reduce((s, l) => s + l.output, 0);
  const healthy = countHealthy(rows);

  // Compose alerts: base alerts + conditionally admin alerts
  const alerts = rows.flatMap(({ line, metrics }) => [
    ...toAlerts(line, metrics),
    ...(userRole === 'admin' ? toAdminAlerts(line) : []),
  ]);

  return (
    <div className="composition-example">
      <div className="example-header example-header--after">
        <h1>✅ After: Composable Primitives</h1>
        <p className="example-subtitle">
          The component directly composes its functions from small primitives.
          A different component could compose a completely different set from the same building blocks.
        </p>
      </div>

      <div className="production-summary" data-testid="composable-summary">
        <h2>Production Summary</h2>
        <p className="summary-text">
          {healthy}/{LINES.length} lines performing well · Overall OEE: {agg.oee.toFixed(1)}%
        </p>
      </div>

      <div className="kpi-grid">
        <KPI label="Total Output" value={totalOutput.toLocaleString()} testId="composable-total-output" />
        <KPI label="Overall OEE" value={`${agg.oee.toFixed(1)}%`} testId="composable-oee" />
        <KPI label="Quality Rate" value={`${agg.quality.toFixed(1)}%`} testId="composable-quality" />
        <KPI label="Availability" value={`${agg.availability.toFixed(1)}%`} testId="composable-availability" />
      </div>

      <section className="production-lines-section">
        <h2>Line Details</h2>
        <table className="status-table" data-testid="composable-table">
          <thead>
            <tr><th>Line</th><th>OEE</th><th>Availability</th><th>Performance</th><th>Quality</th><th>Status</th></tr>
          </thead>
          <tbody>
            {rows.map(({ line, metrics, status }) => (
              <tr key={line.id}>
                <td>{line.name}</td>
                <td>{metrics.oee.toFixed(1)}%</td>
                <td>{metrics.availability.toFixed(1)}%</td>
                <td>{metrics.performance.toFixed(1)}%</td>
                <td>{metrics.quality.toFixed(1)}%</td>
                <td><span className={`status-badge status--${status}`}>{status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {alerts.length > 0 && (
        <section className="alerts-section">
          <h2>Alerts ({alerts.length})</h2>
          <ul className="alert-list" data-testid="composable-alerts">
            {alerts.map((a, i) => (
              <li key={i} className={`alert-item card alert-severity--${a.severity}`}>
                {a.severity === 'critical' && '🚨 '}
                {a.severity === 'warning' && '⚠️ '}
                {a.severity === 'info' && '🔐 '}
                {a.message}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Stratified design reference */}
      <div className="grokking-callout grokking-callout--solution">
        <h3>Grokking Simplicity — Stratified Design</h3>
        <div className="stratified-diagram">
          <div className="stratum stratum--action">
            <div className="stratum-label">⚡ Actions</div>
            <div className="stratum-items">alertsForLine() · adminAlerts()</div>
          </div>
          <div className="stratum-arrow">↑ composes from ↑</div>
          <div className="stratum stratum--calc">
            <div className="stratum-label">🧮 Calculations</div>
            <div className="stratum-items">calcLineMetrics() · calcAggregate() · classifyHealth()</div>
          </div>
          <div className="stratum-arrow">↑ operates on ↑</div>
          <div className="stratum stratum--data">
            <div className="stratum-label">📦 Data</div>
            <div className="stratum-items">ProductionLine · OEEMetrics · LINES</div>
          </div>
        </div>
        <p style={{ marginTop: '0.75rem' }}>
          Each component composes only the primitives it needs.
          Pure calculations are testable with simple assertions — no mocking.
          Adding features means adding new primitives, not growing a monolith.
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
