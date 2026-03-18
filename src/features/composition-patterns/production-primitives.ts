// ── DATA ──────────────────────────────────────────────────────────────
// Inert facts: types and constants. No behavior, no side effects.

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

export type HealthStatus = 'excellent' | 'good' | 'warning' | 'critical';

export interface Alert {
  severity: 'critical' | 'warning' | 'info';
  message: string;
  lineId: string;
}

export const LINES: ProductionLine[] = [
  { id: 'L1', name: 'Line 1', output: 2543, target: 2800, defects: 12, downtimeMinutes: 45,  shiftHours: 8 },
  { id: 'L2', name: 'Line 2', output: 2891, target: 3000, defects: 8,  downtimeMinutes: 20,  shiftHours: 8 },
  { id: 'L3', name: 'Line 3', output: 0,    target: 2500, defects: 0,  downtimeMinutes: 480, shiftHours: 8 },
  { id: 'L4', name: 'Line 4', output: 3412, target: 3200, defects: 5,  downtimeMinutes: 10,  shiftHours: 8 },
  { id: 'L5', name: 'Line 5', output: 1001, target: 2000, defects: 22, downtimeMinutes: 120, shiftHours: 8 },
];

// ── CALCULATIONS ─────────────────────────────────────────────────────
// Pure functions. Same input → same output. No side effects, no I/O.

export function calcAvailability(line: ProductionLine): number {
  if (line.shiftHours <= 0) return 0;
  return ((line.shiftHours * 60 - line.downtimeMinutes) / (line.shiftHours * 60)) * 100;
}

export function calcPerformance(line: ProductionLine): number {
  return line.target > 0 ? (line.output / line.target) * 100 : 0;
}

export function calcQuality(line: ProductionLine): number {
  return line.output > 0 ? ((line.output - line.defects) / line.output) * 100 : 0;
}

export function calcOEE(a: number, p: number, q: number): number {
  return (a / 100) * (p / 100) * (q / 100) * 100;
}

export function calcLineMetrics(line: ProductionLine): OEEMetrics {
  const availability = calcAvailability(line);
  const performance = calcPerformance(line);
  const quality = calcQuality(line);
  return { availability, performance, quality, oee: calcOEE(availability, performance, quality) };
}

export function calcAggregate(metrics: OEEMetrics[]): OEEMetrics {
  const n = metrics.length || 1;
  return {
    availability: metrics.reduce((s, m) => s + m.availability, 0) / n,
    performance:  metrics.reduce((s, m) => s + m.performance, 0) / n,
    quality:      metrics.reduce((s, m) => s + m.quality, 0) / n,
    oee:          metrics.reduce((s, m) => s + m.oee, 0) / n,
  };
}

export function classifyHealth(oee: number, thresholds: { critical: number; warning: number; good: number }): HealthStatus {
  if (oee >= thresholds.good) return 'excellent';
  if (oee >= thresholds.warning) return 'good';
  if (oee >= thresholds.critical) return 'warning';
  return 'critical';
}

// ── ACTIONS ──────────────────────────────────────────────────────────
// Depend on context (role, thresholds, when they run). Built FROM calculations.

export interface AlertThresholds {
  oee: number;
  downtimeMinutes: number;
  quality: number;
  defects: number;
}

export const DEFAULT_ALERT_THRESHOLDS: AlertThresholds = {
  oee: 30,
  downtimeMinutes: 60,
  quality: 95,
  defects: 15,
};

export function alertsForLine(line: ProductionLine, metrics: OEEMetrics, thresholds: AlertThresholds): Alert[] {
  const out: Alert[] = [];
  if (metrics.oee < thresholds.oee)
    out.push({ severity: 'critical', message: `${line.name} OEE critically low (${metrics.oee.toFixed(1)}%)`, lineId: line.id });
  if (line.downtimeMinutes > thresholds.downtimeMinutes)
    out.push({ severity: 'warning', message: `${line.name} downtime ${line.downtimeMinutes}min`, lineId: line.id });
  if (metrics.quality < thresholds.quality)
    out.push({ severity: 'warning', message: `${line.name} quality ${metrics.quality.toFixed(1)}%`, lineId: line.id });
  return out;
}

export function adminAlerts(line: ProductionLine, defectLimit: number): Alert[] {
  return line.defects > defectLimit
    ? [{ severity: 'info', message: `[Admin] ${line.name} defects (${line.defects}) over limit`, lineId: line.id }]
    : [];
}
