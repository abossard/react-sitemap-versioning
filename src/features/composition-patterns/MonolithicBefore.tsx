/**
 * ❌ BEFORE: The Monolithic Global Function Anti-Pattern
 *
 * This component demonstrates the problem described in "Grokking Simplicity" (Eric Normand):
 * A single global function that mixes DATA, CALCULATIONS, and ACTIONS together.
 *
 * Problems:
 * - Every consumer gets ALL or NOTHING — you can't reuse just the calculation logic
 * - Testing requires mocking global state (Zustand store) even for pure math
 * - Adding new features makes the function bigger and every consumer more expensive to retest
 * - Changes to the alert action force retesting of the KPI calculation logic
 * - The function has hidden dependencies on global state (useAppStore)
 */

import { useState } from 'react';
import { useAppStore } from '@core/store/app-store';

// ── Simulated "global state" for production data ──────────────────────
// In real apps this comes from an API; here we inline it for the demo.

interface ProductionLine {
  id: string;
  name: string;
  output: number;
  target: number;
  defects: number;
  downtimeMinutes: number;
  shiftHours: number;
}

const RAW_LINES: ProductionLine[] = [
  { id: 'L1', name: 'Line 1', output: 2543, target: 2800, defects: 12, downtimeMinutes: 45, shiftHours: 8 },
  { id: 'L2', name: 'Line 2', output: 2891, target: 3000, defects: 8,  downtimeMinutes: 20, shiftHours: 8 },
  { id: 'L3', name: 'Line 3', output: 0,    target: 2500, defects: 0,  downtimeMinutes: 480, shiftHours: 8 },
  { id: 'L4', name: 'Line 4', output: 3412, target: 3200, defects: 5,  downtimeMinutes: 10, shiftHours: 8 },
  { id: 'L5', name: 'Line 5', output: 1001, target: 2000, defects: 22, downtimeMinutes: 120, shiftHours: 8 },
];

// ── ❌ THE MONOLITHIC FUNCTION ────────────────────────────────────────
// This is the anti-pattern: one big function that does everything.
// It reads global state, computes KPIs, formats output, generates alerts,
// and mutates state — all tangled together.

interface MonolithicResult {
  totalOutput: number;
  totalTarget: number;
  overallOEE: number;
  overallQuality: number;
  overallAvailability: number;
  lineResults: {
    id: string;
    name: string;
    oee: number;
    quality: number;
    availability: number;
    performance: number;
    status: 'excellent' | 'good' | 'warning' | 'critical';
    formattedOEE: string;
    alerts: string[];
  }[];
  alerts: string[];
  summary: string;
}

function processProductionData(
  lines: ProductionLine[],
  userRole: string,
  thresholds: { critical: number; warning: number; good: number },
): MonolithicResult {
  // ── MIXED: Calculations + Data formatting + Alert logic ──
  const lineResults = lines.map((line) => {
    // CALCULATION: OEE components
    const availability = line.shiftHours > 0
      ? ((line.shiftHours * 60 - line.downtimeMinutes) / (line.shiftHours * 60)) * 100
      : 0;
    const performance = line.target > 0 ? (line.output / line.target) * 100 : 0;
    const quality = line.output > 0
      ? ((line.output - line.defects) / line.output) * 100
      : 0;
    const oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;

    // ACTION: Determine status (depends on thresholds — a business rule)
    let status: 'excellent' | 'good' | 'warning' | 'critical';
    if (oee >= thresholds.good) status = 'excellent';
    else if (oee >= thresholds.warning) status = 'good';
    else if (oee >= thresholds.critical) status = 'warning';
    else status = 'critical';

    // ACTION: Generate alerts (side-effect-like: accumulates messages)
    const alerts: string[] = [];
    if (oee < thresholds.critical) {
      alerts.push(`🚨 ${line.name} OEE critically low at ${oee.toFixed(1)}%`);
    }
    if (line.downtimeMinutes > 60) {
      alerts.push(`⏱️ ${line.name} has ${line.downtimeMinutes}min downtime`);
    }
    if (quality < 95) {
      alerts.push(`⚠️ ${line.name} quality below 95% at ${quality.toFixed(1)}%`);
    }
    // ACTION: Admin-only alert (role-coupled logic)
    if (userRole === 'admin' && line.defects > 15) {
      alerts.push(`🔐 [Admin] ${line.name} defect count (${line.defects}) exceeds threshold`);
    }

    return {
      id: line.id,
      name: line.name,
      oee,
      quality,
      availability,
      performance,
      status,
      formattedOEE: `${oee.toFixed(1)}%`,
      alerts,
    };
  });

  // CALCULATION: Aggregates
  const totalOutput = lines.reduce((sum, l) => sum + l.output, 0);
  const totalTarget = lines.reduce((sum, l) => sum + l.target, 0);
  const overallOEE = lineResults.reduce((sum, r) => sum + r.oee, 0) / lineResults.length;
  const overallQuality = lineResults.reduce((sum, r) => sum + r.quality, 0) / lineResults.length;
  const overallAvailability = lineResults.reduce((sum, r) => sum + r.availability, 0) / lineResults.length;

  // ACTION: Collect all alerts
  const alerts = lineResults.flatMap((r) => r.alerts);

  // ACTION: Generate summary (formatting mixed with calculation)
  const summary = `${lineResults.filter((r) => r.status === 'excellent' || r.status === 'good').length}/${lineResults.length} lines performing well · Overall OEE: ${overallOEE.toFixed(1)}%`;

  return {
    totalOutput,
    totalTarget,
    overallOEE,
    overallQuality,
    overallAvailability,
    lineResults,
    alerts,
    summary,
  };
}

// ── THE COMPONENT ─────────────────────────────────────────────────────

export function MonolithicBefore() {
  const userRole = useAppStore((s) => s.user.role);
  const [thresholds] = useState({ critical: 30, warning: 60, good: 80 });

  // Call the monolithic function — all or nothing
  const result = processProductionData(RAW_LINES, userRole, thresholds);

  return (
    <div className="composition-example">
      <div className="example-header example-header--before">
        <h1>❌ Before: Monolithic Global Function</h1>
        <p className="example-subtitle">
          One large <code>processProductionData()</code> function that mixes data, calculations, and
          actions. Every consumer must take all or nothing.
        </p>
      </div>

      {/* Problem callout */}
      <div className="grokking-callout grokking-callout--problem">
        <h3>🔍 What's Wrong Here?</h3>
        <p>
          The function <code>processProductionData()</code> does <strong>everything</strong>:
          computes OEE metrics, determines alert thresholds, formats display strings, generates
          role-specific alerts, and produces summaries. If you only need the raw OEE number,
          you still pay for all the rest. Every change forces retesting <em>all</em> consumers.
        </p>
        <div className="code-anatomy">
          <div className="anatomy-item anatomy-item--data">📦 DATA: Raw production line records</div>
          <div className="anatomy-item anatomy-item--calc">🧮 CALCULATION: OEE = availability × performance × quality</div>
          <div className="anatomy-item anatomy-item--action">⚡ ACTION: Generate role-based alerts, format strings, produce summary</div>
          <div className="anatomy-item anatomy-item--mixed">🔀 ALL MIXED in one function — cannot reuse parts independently</div>
        </div>
      </div>

      {/* Results display */}
      <div className="production-summary" data-testid="monolithic-summary">
        <h2>Production Summary</h2>
        <p className="summary-text">{result.summary}</p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="monolithic-total-output">{result.totalOutput.toLocaleString()}</div>
          <div className="kpi-label">Total Output</div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="monolithic-oee">{result.overallOEE.toFixed(1)}%</div>
          <div className="kpi-label">Overall OEE</div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="monolithic-quality">{result.overallQuality.toFixed(1)}%</div>
          <div className="kpi-label">Quality Rate</div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-value" data-testid="monolithic-availability">{result.overallAvailability.toFixed(1)}%</div>
          <div className="kpi-label">Availability</div>
        </div>
      </div>

      {/* Line-by-line table */}
      <section className="production-lines-section">
        <h2>Production Line Details</h2>
        <table className="status-table" data-testid="monolithic-table">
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
            {result.lineResults.map((line) => (
              <tr key={line.id}>
                <td>{line.name}</td>
                <td>{line.formattedOEE}</td>
                <td>{line.availability.toFixed(1)}%</td>
                <td>{line.performance.toFixed(1)}%</td>
                <td>{line.quality.toFixed(1)}%</td>
                <td>
                  <span className={`status-badge status--${line.status}`}>{line.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Alerts */}
      {result.alerts.length > 0 && (
        <section className="alerts-section">
          <h2>Alerts ({result.alerts.length})</h2>
          <ul className="alert-list" data-testid="monolithic-alerts">
            {result.alerts.map((alert, i) => (
              <li key={i} className="alert-item card">{alert}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Code explanation */}
      <div className="grokking-callout grokking-callout--info">
        <h3>📖 Grokking Simplicity — The Problem</h3>
        <p>
          Eric Normand's <em>Grokking Simplicity</em> classifies code into three categories:
        </p>
        <ul>
          <li><strong>Data:</strong> Inert facts (production line records, thresholds)</li>
          <li><strong>Calculations:</strong> Pure functions — same input → same output, no side effects (OEE math)</li>
          <li><strong>Actions:</strong> Functions that depend on <em>when</em> or <em>how often</em> they run (alerts, state mutations, role checks)</li>
        </ul>
        <p>
          When these are mixed in a single function, every change to one concern forces retesting
          of all the others. The function grows in value but every addition makes further changes
          <strong> more expensive</strong>.
        </p>
      </div>
    </div>
  );
}
