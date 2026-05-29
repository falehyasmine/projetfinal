"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcMTTA = calcMTTA;
exports.calcMTTR = calcMTTR;
exports.calcMTBF = calcMTBF;
exports.calcAvailability = calcAvailability;
exports.calculateAllKpis = calculateAllKpis;
exports.calculateMaintenanceKpis = calculateMaintenanceKpis;
function calcMTTA(alerts) {
    const acknowledgedAlerts = alerts.filter(a => a.acknowledgedAt !== null);
    if (acknowledgedAlerts.length === 0)
        return null;
    const totalMinutes = acknowledgedAlerts.reduce((sum, alert) => {
        const created = new Date(alert.createdAt).getTime();
        const acknowledged = new Date(alert.acknowledgedAt).getTime();
        return sum + (acknowledged - created) / 60000;
    }, 0);
    return Math.round((totalMinutes / acknowledgedAlerts.length) * 10) / 10;
}
function calcMTTR(alerts) {
    const resolvedAlerts = alerts.filter(a => a.resolvedAt !== null);
    if (resolvedAlerts.length === 0)
        return null;
    const totalMinutes = resolvedAlerts.reduce((sum, alert) => {
        const created = new Date(alert.createdAt).getTime();
        const resolved = new Date(alert.resolvedAt).getTime();
        return sum + (resolved - created) / 60000;
    }, 0);
    return Math.round((totalMinutes / resolvedAlerts.length) * 10) / 10;
}
function calcMTBF(alerts, periodStart, periodEnd) {
    const failures = alerts.filter(a => a.priority === 'CRITIQUE');
    if (failures.length === 0)
        return null;
    const totalPeriodMinutes = (periodEnd.getTime() - periodStart.getTime()) / 60000;
    const resolvedFailures = failures.filter(a => a.resolvedAt !== null);
    const totalRepairTime = resolvedFailures.reduce((sum, alert) => {
        const created = new Date(alert.createdAt).getTime();
        const resolved = new Date(alert.resolvedAt).getTime();
        return sum + (resolved - created) / 60000;
    }, 0);
    const operatingTime = totalPeriodMinutes - totalRepairTime;
    const mtbf = operatingTime / failures.length;
    return Math.round(mtbf * 10) / 10;
}
function calcAvailability(mtbf, mttr) {
    if (mtbf === null || mttr === null)
        return null;
    if (mtbf + mttr === 0)
        return 100;
    const availability = (mtbf / (mtbf + mttr)) * 100;
    return Math.round(availability * 10) / 10;
}
function calculateAllKpis(alerts, periodStart, periodEnd) {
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
function calculateMaintenanceKpis(alerts) {
    const sortedAlerts = [...alerts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const resolvedAlerts = alerts
        .filter(a => a.resolvedAt !== null)
        .sort((a, b) => new Date(b.resolvedAt).getTime() - new Date(a.resolvedAt).getTime());
    let mtta = null;
    const latestAlert = sortedAlerts[0];
    if (latestAlert?.acknowledgedAt) {
        const created = new Date(latestAlert.createdAt).getTime();
        const acked = new Date(latestAlert.acknowledgedAt).getTime();
        mtta = Math.round(((acked - created) / 60000) * 10) / 10;
    }
    let mttr = null;
    const last2Resolved = resolvedAlerts.slice(0, 2);
    if (last2Resolved.length > 0) {
        const totalMTTR = last2Resolved.reduce((sum, alert) => {
            const created = new Date(alert.createdAt).getTime();
            const resolved = new Date(alert.resolvedAt).getTime();
            return sum + (resolved - created) / 60000;
        }, 0);
        mttr = Math.round((totalMTTR / last2Resolved.length) * 10) / 10;
    }
    let mtbf = null;
    if (resolvedAlerts.length >= 2) {
        const panne1 = new Date(resolvedAlerts[0].createdAt).getTime();
        const panne2 = new Date(resolvedAlerts[1].createdAt).getTime();
        mtbf = Math.round((Math.abs(panne1 - panne2) / 60000) * 10) / 10;
    }
    const availability = calcAvailability(mtbf, mttr);
    const lastResolved = resolvedAlerts[0];
    const lastFailureAt = lastResolved ? new Date(lastResolved.resolvedAt) : null;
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
//# sourceMappingURL=kpi.js.map