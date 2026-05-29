interface AlertForKpi {
    createdAt: Date;
    acknowledgedAt: Date | null;
    resolvedAt: Date | null;
    priority?: string;
}
export declare function calcMTTA(alerts: AlertForKpi[]): number | null;
export declare function calcMTTR(alerts: AlertForKpi[]): number | null;
export declare function calcMTBF(alerts: AlertForKpi[], periodStart: Date, periodEnd: Date): number | null;
export declare function calcAvailability(mtbf: number | null, mttr: number | null): number | null;
export declare function calculateAllKpis(alerts: AlertForKpi[], periodStart: Date, periodEnd: Date): {
    mtta: number | null;
    mttr: number | null;
    mtbf: number | null;
    availability: number | null;
    alertCount: number;
};
export declare function calculateMaintenanceKpis(alerts: AlertForKpi[]): {
    mtta: number | null;
    mttr: number | null;
    mtbf: number | null;
    availability: number | null;
    lastFailureAt: Date | null;
    timeSinceLastFailure: number | null;
};
export {};
