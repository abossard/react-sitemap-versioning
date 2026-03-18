/**
 * ✅ Composable Production Primitives
 *
 * Following "Grokking Simplicity" (Eric Normand), this module separates code into:
 *
 *   📦 DATA    — Inert facts: types, constants, raw records
 *   🧮 CALC    — Pure functions: same input → same output, no side effects
 *   ⚡ ACTION  — Functions that depend on when/how often they run (state, I/O, alerts)
 *
 * Components compose ONLY the pieces they need. A dashboard that just shows OEE numbers
 * only imports the calculation layer — no alert logic, no role checks, no formatting.
 *
 * This is "stratified design": higher layers depend on lower layers, never the reverse.
 *
 *   ┌─────────────────────────────────┐
 *   │  ACTIONS (alert, format, role)  │  ← depends on calculations
 *   ├─────────────────────────────────┤
 *   │  CALCULATIONS (OEE, aggregates) │  ← depends on data
 *   ├─────────────────────────────────┤
 *   │  DATA (types, constants)        │  ← depends on nothing
 *   └─────────────────────────────────┘
 */

// ═══════════════════════════════════════════════════════════════════════
// 📦 DATA LAYER — Inert facts, types, constants
// ═══════════════════════════════════════════════════════════════════════

export interface ProductionLine {
  id: string;
  name: string;
  output: number;
  target: number;
  defects: number;
  downtimeMinutes: number;
  shiftHours: number;
}

export interface OEEMetrics {
  availability: number;
  performance: number;
  quality: number;
  oee: number;
}

export interface StatusThresholds {
  critical: number;
  warning: number;
  good: number;
}

export type HealthStatus = 'excellent' | 'good' | 'warning' | 'critical';

export const DEFAULT_THRESHOLDS: StatusThresholds = {
  critical: 30,
  warning: 60,
  good: 80,
};

export const SAMPLE_LINES: ProductionLine[] = [
  { id: 'L1', name: 'Line 1', output: 2543, target: 2800, defects: 12, downtimeMinutes: 45, shiftHours: 8 },
  { id: 'L2', name: 'Line 2', output: 2891, target: 3000, defects: 8,  downtimeMinutes: 20, shiftHours: 8 },
  { id: 'L3', name: 'Line 3', output: 0,    target: 2500, defects: 0,  downtimeMinutes: 480, shiftHours: 8 },
  { id: 'L4', name: 'Line 4', output: 3412, target: 3200, defects: 5,  downtimeMinutes: 10, shiftHours: 8 },
  { id: 'L5', name: 'Line 5', output: 1001, target: 2000, defects: 22, downtimeMinutes: 120, shiftHours: 8 },
];


// ═══════════════════════════════════════════════════════════════════════
// 🧮 CALCULATIONS LAYER — Pure functions, no side effects
// ═══════════════════════════════════════════════════════════════════════
// These can be tested with simple input/output assertions.
// They never read global state, never mutate anything, never perform I/O.

/** Compute availability percentage for a single production line */
export function calcAvailability(line: ProductionLine): number {
  if (line.shiftHours <= 0) return 0;
  const totalMinutes = line.shiftHours * 60;
  return ((totalMinutes - line.downtimeMinutes) / totalMinutes) * 100;
}

/** Compute performance percentage (output vs target) */
export function calcPerformance(line: ProductionLine): number {
  if (line.target <= 0) return 0;
  return (line.output / line.target) * 100;
}

/** Compute quality percentage (good units / total units) */
export function calcQuality(line: ProductionLine): number {
  if (line.output <= 0) return 0;
  return ((line.output - line.defects) / line.output) * 100;
}

/** Compute OEE (Overall Equipment Effectiveness) from its three components */
export function calcOEE(availability: number, performance: number, quality: number): number {
  return (availability / 100) * (performance / 100) * (quality / 100) * 100;
}

/** Compute all OEE metrics for a single line — pure composition of the above */
export function calcLineMetrics(line: ProductionLine): OEEMetrics {
  const availability = calcAvailability(line);
  const performance = calcPerformance(line);
  const quality = calcQuality(line);
  const oee = calcOEE(availability, performance, quality);
  return { availability, performance, quality, oee };
}

/** Compute aggregate metrics across multiple lines */
export function calcAggregateMetrics(lineMetrics: OEEMetrics[]): OEEMetrics {
  const count = lineMetrics.length;
  if (count === 0) return { availability: 0, performance: 0, quality: 0, oee: 0 };
  return {
    availability: lineMetrics.reduce((s, m) => s + m.availability, 0) / count,
    performance: lineMetrics.reduce((s, m) => s + m.performance, 0) / count,
    quality: lineMetrics.reduce((s, m) => s + m.quality, 0) / count,
    oee: lineMetrics.reduce((s, m) => s + m.oee, 0) / count,
  };
}

/** Sum total output across lines — a simple fold */
export function calcTotalOutput(lines: ProductionLine[]): number {
  return lines.reduce((sum, l) => sum + l.output, 0);
}

/** Sum total target across lines */
export function calcTotalTarget(lines: ProductionLine[]): number {
  return lines.reduce((sum, l) => sum + l.target, 0);
}

/** Classify a line's health status based on thresholds — still pure (no side effects) */
export function classifyStatus(oee: number, thresholds: StatusThresholds): HealthStatus {
  if (oee >= thresholds.good) return 'excellent';
  if (oee >= thresholds.warning) return 'good';
  if (oee >= thresholds.critical) return 'warning';
  return 'critical';
}

/** Count lines by status — pure aggregation */
export function countByStatus(
  lines: ProductionLine[],
  thresholds: StatusThresholds,
): Record<HealthStatus, number> {
  const counts: Record<HealthStatus, number> = { excellent: 0, good: 0, warning: 0, critical: 0 };
  for (const line of lines) {
    const metrics = calcLineMetrics(line);
    const status = classifyStatus(metrics.oee, thresholds);
    counts[status]++;
  }
  return counts;
}


// ═══════════════════════════════════════════════════════════════════════
// ⚡ ACTIONS LAYER — Depend on "when" or context; compose from calcs
// ═══════════════════════════════════════════════════════════════════════
// These functions use calculations but add context-dependent behavior
// (role checks, alert generation, formatting with locale, etc.)

export interface Alert {
  severity: 'critical' | 'warning' | 'info';
  message: string;
  lineId: string;
}

/** Generate operational alerts for a line — depends on business rules */
export function generateLineAlerts(
  line: ProductionLine,
  metrics: OEEMetrics,
  thresholds: StatusThresholds,
): Alert[] {
  const alerts: Alert[] = [];

  if (metrics.oee < thresholds.critical) {
    alerts.push({
      severity: 'critical',
      message: `${line.name} OEE critically low at ${metrics.oee.toFixed(1)}%`,
      lineId: line.id,
    });
  }

  if (line.downtimeMinutes > 60) {
    alerts.push({
      severity: 'warning',
      message: `${line.name} has ${line.downtimeMinutes}min downtime`,
      lineId: line.id,
    });
  }

  if (metrics.quality < 95) {
    alerts.push({
      severity: 'warning',
      message: `${line.name} quality below 95% at ${metrics.quality.toFixed(1)}%`,
      lineId: line.id,
    });
  }

  return alerts;
}

/** Admin-only alerts — role-scoped action */
export function generateAdminAlerts(line: ProductionLine): Alert[] {
  const alerts: Alert[] = [];
  if (line.defects > 15) {
    alerts.push({
      severity: 'info',
      message: `[Admin] ${line.name} defect count (${line.defects}) exceeds threshold`,
      lineId: line.id,
    });
  }
  return alerts;
}

/** Format a summary string — action because it couples display logic */
export function formatSummary(
  lines: ProductionLine[],
  thresholds: StatusThresholds,
  aggregateOEE: number,
): string {
  const counts = countByStatus(lines, thresholds);
  const wellCount = counts.excellent + counts.good;
  return `${wellCount}/${lines.length} lines performing well · Overall OEE: ${aggregateOEE.toFixed(1)}%`;
}
