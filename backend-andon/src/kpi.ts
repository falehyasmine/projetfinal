/**
 * KPI Calculation Functions
 * All values are in minutes, rounded to 1 decimal place
 */

interface AlertForKpi {
  createdAt: Date;
  acknowledgedAt: Date | null;
  resolvedAt: Date | null;
  priority?: string;
}

/**
 * MTTA (Mean Time To Acknowledge)
 * Average time between alert creation and acknowledgment
 */
export function calcMTTA(alerts: AlertForKpi[]): number | null {
  const acknowledgedAlerts = alerts.filter(a => a.acknowledgedAt !== null);
  
  if (acknowledgedAlerts.length === 0) return null;
  
  const totalMinutes = acknowledgedAlerts.reduce((sum, alert) => {
    const created = new Date(alert.createdAt).getTime();
    const acknowledged = new Date(alert.acknowledgedAt!).getTime();
    return sum + (acknowledged - created) / 60000;
  }, 0);
  
  return Math.round((totalMinutes / acknowledgedAlerts.length) * 10) / 10;
}

/**
 * MTTR (Mean Time To Resolve)
 * Average time between alert creation and resolution
 */
export function calcMTTR(alerts: AlertForKpi[]): number | null {
  const resolvedAlerts = alerts.filter(a => a.resolvedAt !== null);
  
  if (resolvedAlerts.length === 0) return null;
  
  const totalMinutes = resolvedAlerts.reduce((sum, alert) => {
    const created = new Date(alert.createdAt).getTime();
    const resolved = new Date(alert.resolvedAt!).getTime();
    return sum + (resolved - created) / 60000;
  }, 0);
  
  return Math.round((totalMinutes / resolvedAlerts.length) * 10) / 10;
}

/**
 * MTBF (Mean Time Between Failures)
 * (Total period duration - sum of MTTR) / number of failures
 */
export function calcMTBF(
  alerts: AlertForKpi[],
  periodStart: Date,
  periodEnd: Date
): number | null {
  // Only count critical alerts as failures
  const failures = alerts.filter(a => a.priority === 'CRITIQUE');
  
  if (failures.length === 0) return null;
  
  const totalPeriodMinutes = (periodEnd.getTime() - periodStart.getTime()) / 60000;
  
  // Calculate total repair time (sum of MTTR for resolved alerts)
  const resolvedFailures = failures.filter(a => a.resolvedAt !== null);
  const totalRepairTime = resolvedFailures.reduce((sum, alert) => {
    const created = new Date(alert.createdAt).getTime();
    const resolved = new Date(alert.resolvedAt!).getTime();
    return sum + (resolved - created) / 60000;
  }, 0);
  
  // MTBF = (Total time - Repair time) / Number of failures
  const operatingTime = totalPeriodMinutes - totalRepairTime;
  const mtbf = operatingTime / failures.length;
  
  return Math.round(mtbf * 10) / 10;
}

/**
 * Availability
 * MTBF / (MTBF + MTTR) × 100
 */
export function calcAvailability(mtbf: number | null, mttr: number | null): number | null {
  if (mtbf === null || mttr === null) return null;
  if (mtbf + mttr === 0) return 100;
  
  const availability = (mtbf / (mtbf + mttr)) * 100;
  return Math.round(availability * 10) / 10;
}

/**
 * Calculate all KPIs at once
 */
export function calculateAllKpis(
  alerts: AlertForKpi[],
  periodStart: Date,
  periodEnd: Date
): {
  mtta: number | null;
  mttr: number | null;
  mtbf: number | null;
  availability: number | null;
  alertCount: number;
} {
  const mtta = calcMTTA(alerts);
  const mttr = calcMTTR(alerts);
  const mtbf = calcMTBF(alerts, periodStart, periodEnd);
  const availability = calcAvailability(mtbf, mttr);
  
  return {
    mtta,
    mttr,
    mtbf,
    availability,
    alertCount: alerts.length,
  };
}

/**
 * Calculate KPIs for maintenance mode (live)
 * Based on the last 2 resolved alerts
 */
export function calculateMaintenanceKpis(alerts: AlertForKpi[]): {
  mtta: number | null;
  mttr: number | null;
  mtbf: number | null;
  availability: number | null;
  lastFailureAt: Date | null;
  timeSinceLastFailure: number | null;
} {
  // Sort by creation date (most recent first)
  const sortedAlerts = [...alerts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  
  // Get resolved alerts sorted by resolvedAt
  const resolvedAlerts = alerts
    .filter(a => a.resolvedAt !== null)
    .sort((a, b) => new Date(b.resolvedAt!).getTime() - new Date(a.resolvedAt!).getTime());
  
  // MTTA from latest alert
  let mtta: number | null = null;
  const latestAlert = sortedAlerts[0];
  if (latestAlert?.acknowledgedAt) {
    const created = new Date(latestAlert.createdAt).getTime();
    const acked = new Date(latestAlert.acknowledgedAt).getTime();
    mtta = Math.round(((acked - created) / 60000) * 10) / 10;
  }
  
  // MTTR from last 2 resolved alerts
  let mttr: number | null = null;
  const last2Resolved = resolvedAlerts.slice(0, 2);
  if (last2Resolved.length > 0) {
    const totalMTTR = last2Resolved.reduce((sum, alert) => {
      const created = new Date(alert.createdAt).getTime();
      const resolved = new Date(alert.resolvedAt!).getTime();
      return sum + (resolved - created) / 60000;
    }, 0);
    mttr = Math.round((totalMTTR / last2Resolved.length) * 10) / 10;
  }
  
  // MTBF: time between the last 2 failures
  let mtbf: number | null = null;
  if (resolvedAlerts.length >= 2) {
    const panne1 = new Date(resolvedAlerts[0].createdAt).getTime();
    const panne2 = new Date(resolvedAlerts[1].createdAt).getTime();
    mtbf = Math.round((Math.abs(panne1 - panne2) / 60000) * 10) / 10;
  }
  
  // Availability
  const availability = calcAvailability(mtbf, mttr);
  
  // Last failure info
  const lastResolved = resolvedAlerts[0];
  const lastFailureAt = lastResolved ? new Date(lastResolved.resolvedAt!) : null;
  const timeSinceLastFailure = lastFailureAt
    ? Math.round(((Date.now() - lastFailureAt.getTime()) / 60000) * 10) / 10
    : null;
  
  return {
    mtta,
    mttr,
    mtbf,
    availability,
    lastFailureAt,
    timeSinceLastFailure,
  };
}
