/**
 * ✅ AFTER: Composable Architecture — Grokking Simplicity in Practice
 *
 * This component demonstrates the refactored approach:
 * - DATA is defined once in production-primitives.ts (types, constants)
 * - CALCULATIONS are pure functions imported individually
 * - ACTIONS compose calculations with context (role, thresholds)
 * - This component picks ONLY the pieces it needs
 *
 * Benefits:
 * - Each calculation can be tested independently with simple assertions
 * - A component that only needs OEE numbers doesn't pull in alert logic
 * - Adding new features (e.g., shift-level OEE) means adding new calculations,
 *   not growing the monolithic function
 * - Role-specific logic is isolated — changing admin alerts doesn't affect user views
 */

import { useAppStore } from '@core/store/app-store';

// ── Import ONLY what this component needs from the primitives ─────────
import {
  // 📦 Data
  SAMPLE_LINES,
  DEFAULT_THRESHOLDS,
  // 🧮 Calculations (pure functions)
  calcLineMetrics,
  calcAggregateMetrics,
  calcTotalOutput,
  classifyStatus,
  // ⚡ Actions (context-dependent)
  generateLineAlerts,
  generateAdminAlerts,
  formatSummary,
} from './production-primitives';

export function ComposableAfter() {
  const userRole = useAppStore((s) => s.user.role);
  const thresholds = DEFAULT_THRESHOLDS;

  // ── 🧮 CALCULATIONS: Pure, testable, composable ──────────────────
  const lineMetrics = SAMPLE_LINES.map((line) => ({
    line,
    metrics: calcLineMetrics(line),                          // pure
    status: classifyStatus(calcLineMetrics(line).oee, thresholds), // pure
  }));

  const aggregateMetrics = calcAggregateMetrics(lineMetrics.map((lm) => lm.metrics));
  const totalOutput = calcTotalOutput(SAMPLE_LINES);

  // ── ⚡ ACTIONS: Compose alerts from calculation results ───────────
  const alerts = lineMetrics.flatMap(({ line, metrics }) => {
    const baseAlerts = generateLineAlerts(line, metrics, thresholds);
    const adminAlerts = userRole === 'admin' ? generateAdminAlerts(line) : [];
    return [...baseAlerts, ...adminAlerts];
  });

  const summary = formatSummary(SAMPLE_LINES, thresholds, aggregateMetrics.oee);

  return (
    <div className="composition-example">
      <div className="example-header example-header--after">
        <h1>✅ After: Composable Primitives</h1>
        <p className="example-subtitle">
          Data, calculations, and actions are separated. Components import only what they need
          and compose their own behavior from small, testable primitives.
        </p>
      </div>

      {/* Solution callout */}
      <div className="grokking-callout grokking-callout--solution">
        <h3>🎯 What's Better Here?</h3>
        <p>
          Instead of one monolithic function, we have <strong>composable primitives</strong>:
        </p>
        <div className="code-anatomy">
          <div className="anatomy-item anatomy-item--data">
            📦 DATA: <code>ProductionLine</code>, <code>SAMPLE_LINES</code>, <code>DEFAULT_THRESHOLDS</code>
          </div>
          <div className="anatomy-item anatomy-item--calc">
            🧮 CALC: <code>calcAvailability()</code>, <code>calcPerformance()</code>, <code>calcQuality()</code>,
            <code>calcOEE()</code>, <code>calcLineMetrics()</code>, <code>calcAggregateMetrics()</code>
          </div>
          <div className="anatomy-item anatomy-item--action">
            ⚡ ACTION: <code>generateLineAlerts()</code>, <code>generateAdminAlerts()</code>, <code>formatSummary()</code>
          </div>
          <div className="anatomy-item anatomy-item--composed">
            🔧 Each component composes only what it needs — not all or nothing
          </div>
        </div>
      </div>

      {/* Composition diagram */}
      <div className="grokking-callout grokking-callout--diagram">
        <h3>📐 Stratified Design (Grokking Simplicity)</h3>
        <div className="stratified-diagram">
          <div className="stratum stratum--action">
            <div className="stratum-label">⚡ ACTIONS</div>
            <div className="stratum-items">generateLineAlerts() · generateAdminAlerts() · formatSummary()</div>
            <div className="stratum-desc">Depend on context (role, time, I/O)</div>
          </div>
          <div className="stratum-arrow">↑ composes from ↑</div>
          <div className="stratum stratum--calc">
            <div className="stratum-label">🧮 CALCULATIONS</div>
            <div className="stratum-items">calcOEE() · calcLineMetrics() · classifyStatus() · calcAggregateMetrics()</div>
            <div className="stratum-desc">Pure: same input → same output, zero side effects</div>
          </div>
          <div className="stratum-arrow">↑ operates on ↑</div>
          <div className="stratum stratum--data">
            <div className="stratum-label">📦 DATA</div>
            <div className="stratum-items">ProductionLine · OEEMetrics · StatusThresholds · SAMPLE_LINES</div>
            <div className="stratum-desc">Inert facts — just "is", cannot be executed</div>
          </div>
        </div>
      </div>

      {/* Results display — same output, cleaner code */}
      <div className="production-summary" data-testid="composable-summary">
        <h2>Production Summary</h2>
        <p className="summary-text">{summary}</p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="composable-total-output">{totalOutput.toLocaleString()}</div>
          <div className="kpi-label">Total Output</div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="composable-oee">{aggregateMetrics.oee.toFixed(1)}%</div>
          <div className="kpi-label">Overall OEE</div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="composable-quality">{aggregateMetrics.quality.toFixed(1)}%</div>
          <div className="kpi-label">Quality Rate</div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="composable-availability">{aggregateMetrics.availability.toFixed(1)}%</div>
          <div className="kpi-label">Availability</div>
        </div>
      </div>

      {/* Line-by-line table */}
      <section className="production-lines-section">
        <h2>Production Line Details</h2>
        <table className="status-table" data-testid="composable-table">
          <thead>
            <tr>
              <th>Line</th>
              <th>OEE</th>
              <th>Availability</th>
              <th>Performance</th>
              <th>Quality</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {lineMetrics.map(({ line, metrics, status }) => (
              <tr key={line.id}>
                <td>{line.name}</td>
                <td>{metrics.oee.toFixed(1)}%</td>
                <td>{metrics.availability.toFixed(1)}%</td>
                <td>{metrics.performance.toFixed(1)}%</td>
                <td>{metrics.quality.toFixed(1)}%</td>
                <td>
                  <span className={`status-badge status--${status}`}>{status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Alerts */}
      {alerts.length > 0 && (
        <section className="alerts-section">
          <h2>Alerts ({alerts.length})</h2>
          <ul className="alert-list" data-testid="composable-alerts">
            {alerts.map((alert, i) => (
              <li key={i} className={`alert-item card alert-severity--${alert.severity}`}>
                {alert.severity === 'critical' && '🚨 '}
                {alert.severity === 'warning' && '⚠️ '}
                {alert.severity === 'info' && '🔐 '}
                {alert.message}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Benefits explanation */}
      <div className="grokking-callout grokking-callout--info">
        <h3>📖 Grokking Simplicity — The Solution</h3>
        <p>Following <em>Grokking Simplicity</em>'s key principles:</p>
        <ul>
          <li>
            <strong>Separate calculations from actions:</strong> Pure functions like{' '}
            <code>calcOEE()</code> can be tested with simple assertions — no mocking needed.
          </li>
          <li>
            <strong>Stratified design:</strong> Higher layers (actions) depend on lower layers
            (calculations → data), never the reverse.
          </li>
          <li>
            <strong>Composition over inheritance:</strong> Components don't inherit from a base class.
            They compose behavior by selecting which primitives to import.
          </li>
          <li>
            <strong>Minimal coupling:</strong> A dashboard widget that only shows OEE numbers
            imports <code>calcLineMetrics()</code> — no alert logic, no role checks come along.
          </li>
          <li>
            <strong>Growing without breaking:</strong> Adding new calculations (e.g., shift-level OEE)
            means adding new pure functions, not making the monolithic function bigger.
          </li>
        </ul>
      </div>
    </div>
  );
}
