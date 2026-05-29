"use strict";
/**
 * KPI Calculation Functions
 * All values are in minutes, rounded to 1 decimal place
 */
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcMTTA = calcMTTA;
exports.calcMTTR = calcMTTR;
exports.calcMTBF = calcMTBF;
exports.calcAvailability = calcAvailability;
exports.calculateAllKpis = calculateAllKpis;
exports.calculateMaintenanceKpis = calculateMaintenanceKpis;
/**
 * MTTA (Mean Time To Acknowledge)
 * Average time between alert creation and acknowledgment
 */
function calcMTTA(alerts) {
    var acknowledgedAlerts = alerts.filter(function (a) { return a.acknowledgedAt !== null; });
    if (acknowledgedAlerts.length === 0)
        return null;
    var totalMinutes = acknowledgedAlerts.reduce(function (sum, alert) {
        var created = new Date(alert.createdAt).getTime();
        var acknowledged = new Date(alert.acknowledgedAt).getTime();
        return sum + (acknowledged - created) / 60000;
    }, 0);
    return Math.round((totalMinutes / acknowledgedAlerts.length) * 10) / 10;
}
/**
 * MTTR (Mean Time To Resolve)
 * Average time between alert creation and resolution
 */
function calcMTTR(alerts) {
    var resolvedAlerts = alerts.filter(function (a) { return a.resolvedAt !== null; });
    if (resolvedAlerts.length === 0)
        return null;
    var totalMinutes = resolvedAlerts.reduce(function (sum, alert) {
        var created = new Date(alert.createdAt).getTime();
        var resolved = new Date(alert.resolvedAt).getTime();
        return sum + (resolved - created) / 60000;
    }, 0);
    return Math.round((totalMinutes / resolvedAlerts.length) * 10) / 10;
}
/**
 * MTBF (Mean Time Between Failures)
 * (Total period duration - sum of MTTR) / number of failures
 */
function calcMTBF(alerts, periodStart, periodEnd) {
    // Only count critical alerts as failures
    var failures = alerts.filter(function (a) { return a.priority === 'CRITIQUE'; });
    if (failures.length === 0)
        return null;
    var totalPeriodMinutes = (periodEnd.getTime() - periodStart.getTime()) / 60000;
    // Calculate total repair time (sum of MTTR for resolved alerts)
    var resolvedFailures = failures.filter(function (a) { return a.resolvedAt !== null; });
    var totalRepairTime = resolvedFailures.reduce(function (sum, alert) {
        var created = new Date(alert.createdAt).getTime();
        var resolved = new Date(alert.resolvedAt).getTime();
        return sum + (resolved - created) / 60000;
    }, 0);
    // MTBF = (Total time - Repair time) / Number of failures
    var operatingTime = totalPeriodMinutes - totalRepairTime;
    var mtbf = operatingTime / failures.length;
    return Math.round(mtbf * 10) / 10;
}
/**
 * Availability
 * MTBF / (MTBF + MTTR) × 100
 */
function calcAvailability(mtbf, mttr) {
    if (mtbf === null || mttr === null)
        return null;
    if (mtbf + mttr === 0)
        return 100;
    var availability = (mtbf / (mtbf + mttr)) * 100;
    return Math.round(availability * 10) / 10;
}
/**
 * Calculate all KPIs at once
 */
function calculateAllKpis(alerts, periodStart, periodEnd) {
    var mtta = calcMTTA(alerts);
    var mttr = calcMTTR(alerts);
    var mtbf = calcMTBF(alerts, periodStart, periodEnd);
    var availability = calcAvailability(mtbf, mttr);
    return {
        mtta: mtta,
        mttr: mttr,
        mtbf: mtbf,
        availability: availability,
        alertCount: alerts.length,
    };
}
/**
 * Calculate KPIs for maintenance mode (live)
 * Based on the last 2 resolved alerts
 */
function calculateMaintenanceKpis(alerts) {
    // Sort by creation date (most recent first)
    var sortedAlerts = __spreadArray([], alerts, true).sort(function (a, b) { return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); });
    // Get resolved alerts sorted by resolvedAt
    var resolvedAlerts = alerts
        .filter(function (a) { return a.resolvedAt !== null; })
        .sort(function (a, b) { return new Date(b.resolvedAt).getTime() - new Date(a.resolvedAt).getTime(); });
    // MTTA from latest alert
    var mtta = null;
    var latestAlert = sortedAlerts[0];
    if (latestAlert === null || latestAlert === void 0 ? void 0 : latestAlert.acknowledgedAt) {
        var created = new Date(latestAlert.createdAt).getTime();
        var acked = new Date(latestAlert.acknowledgedAt).getTime();
        mtta = Math.round(((acked - created) / 60000) * 10) / 10;
    }
    // MTTR from last 2 resolved alerts
    var mttr = null;
    var last2Resolved = resolvedAlerts.slice(0, 2);
    if (last2Resolved.length > 0) {
        var totalMTTR = last2Resolved.reduce(function (sum, alert) {
            var created = new Date(alert.createdAt).getTime();
            var resolved = new Date(alert.resolvedAt).getTime();
            return sum + (resolved - created) / 60000;
        }, 0);
        mttr = Math.round((totalMTTR / last2Resolved.length) * 10) / 10;
    }
    // MTBF: time between the last 2 failures
    var mtbf = null;
    if (resolvedAlerts.length >= 2) {
        var panne1 = new Date(resolvedAlerts[0].createdAt).getTime();
        var panne2 = new Date(resolvedAlerts[1].createdAt).getTime();
        mtbf = Math.round((Math.abs(panne1 - panne2) / 60000) * 10) / 10;
    }
    // Availability
    var availability = calcAvailability(mtbf, mttr);
    // Last failure info
    var lastResolved = resolvedAlerts[0];
    var lastFailureAt = lastResolved ? new Date(lastResolved.resolvedAt) : null;
    var timeSinceLastFailure = lastFailureAt
        ? Math.round(((Date.now() - lastFailureAt.getTime()) / 60000) * 10) / 10
        : null;
    return {
        mtta: mtta,
        mttr: mttr,
        mtbf: mtbf,
        availability: availability,
        lastFailureAt: lastFailureAt,
        timeSinceLastFailure: timeSinceLastFailure,
    };
}
