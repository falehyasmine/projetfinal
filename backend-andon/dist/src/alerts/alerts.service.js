"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const alerts_gateway_1 = require("../gateway/alerts.gateway");
const schedule_1 = require("@nestjs/schedule");
const kpi_1 = require("../kpi");
let AlertsService = class AlertsService {
    constructor(prisma, gateway) {
        this.prisma = prisma;
        this.gateway = gateway;
    }
    async handleDailyKpiSnapshot() {
        console.log(' Cron KPI Snapshot démarré...');
        await this.generateKpiSnapshots();
        console.log(' Cron KPI Snapshot terminé');
    }
    async create(dto) {
        const alert = await this.prisma.alert.create({
            data: {
                ...dto,
                statut: client_1.AlertStatus.DECLENCHEE,
            },
            include: {
                technicien: { select: { nom: true, prenom: true, email: true } },
            },
        });
        this.gateway.emitNouvelleAlerte(alert);
        return alert;
    }
    async findAll(statut) {
        return this.prisma.alert.findMany({
            where: statut ? { statut } : {},
            orderBy: [
                { priority: 'desc' },
                { createdAt: 'desc' },
            ],
            include: {
                technicien: { select: { nom: true, prenom: true } },
            },
        });
    }
    async findOne(id) {
        const alert = await this.prisma.alert.findUnique({
            where: { id },
            include: {
                technicien: { select: { nom: true, prenom: true, email: true } },
                escalades: true,
            },
        });
        if (!alert)
            throw new common_1.NotFoundException(`Alerte #${id} introuvable`);
        return alert;
    }
    async acquitter(id, technicienId) {
        const existing = await this.findOne(id);
        const acknowledgedAt = existing.acknowledgedAt || new Date();
        const alert = await this.prisma.alert.update({
            where: { id },
            data: {
                statut: client_1.AlertStatus.ACQUITTEE,
                technicienId,
                acknowledgedAt,
            },
        });
        this.gateway.emitStatutChange(alert);
        return alert;
    }
    async demarrerIntervention(id) {
        const existing = await this.findOne(id);
        const startedAt = existing.startedAt || new Date();
        const alert = await this.prisma.alert.update({
            where: { id },
            data: {
                statut: client_1.AlertStatus.EN_COURS,
                startedAt,
            },
        });
        this.gateway.emitStatutChange(alert);
        return alert;
    }
    async resoudre(id, descriptionResolution, failureCodeId) {
        const existing = await this.findOne(id);
        const resolvedAt = existing.resolvedAt || new Date();
        const alert = await this.prisma.alert.update({
            where: { id },
            data: {
                statut: client_1.AlertStatus.RESOLUE,
                resolvedAt,
                descriptionResolution,
                failureCodeId,
            },
            include: {
                failureCode: true,
            },
        });
        this.gateway.emitStatutChange(alert);
        const kpis = await this.getKpis();
        this.gateway.emitKpisUpdate(kpis);
        await this.saveAllKpiSnapshots(alert.machineName);
        return alert;
    }
    async annuler(id) {
        const existing = await this.findOne(id);
        const resolvedAt = existing.resolvedAt || new Date();
        const alert = await this.prisma.alert.update({
            where: { id },
            data: {
                statut: client_1.AlertStatus.ANNULEE,
                resolvedAt,
            },
        });
        this.gateway.emitStatutChange(alert);
        return alert;
    }
    async getKpis(machineName) {
        const where = machineName ? { machineName } : {};
        const alertes = await this.prisma.alert.findMany({
            where: { ...where, statut: client_1.AlertStatus.RESOLUE },
        });
        const mttaList = alertes
            .filter(a => a.acknowledgedAt)
            .map(a => (a.acknowledgedAt.getTime() - a.createdAt.getTime()) / 1000 / 60);
        const mtta = mttaList.length > 0
            ? mttaList.reduce((a, b) => a + b, 0) / mttaList.length : 0;
        const mttrList = alertes
            .filter(a => a.resolvedAt)
            .map(a => (a.resolvedAt.getTime() - a.createdAt.getTime()) / 1000 / 60);
        const mttr = mttrList.length > 0
            ? mttrList.reduce((a, b) => a + b, 0) / mttrList.length : 0;
        const dates = alertes.map(a => a.createdAt.getTime()).sort();
        const mtbfList = [];
        for (let i = 1; i < dates.length; i++) {
            mtbfList.push((dates[i] - dates[i - 1]) / 1000 / 60);
        }
        const mtbf = mtbfList.length > 0
            ? mtbfList.reduce((a, b) => a + b, 0) / mtbfList.length : 0;
        const now = Date.now();
        const oldest = dates.length > 0 ? dates[0] : now;
        const totalTime = (now - oldest) / 1000 / 60 || 24 * 60;
        const downTime = mttrList.reduce((a, b) => a + b, 0);
        const availability = ((totalTime - downTime) / totalTime) * 100;
        return {
            totalAlertes: alertes.length,
            mtta: Math.round(mtta * 10) / 10,
            mttr: Math.round(mttr * 10) / 10,
            mtbf: Math.round(mtbf * 10) / 10,
            availability: Math.round(Math.min(availability, 100) * 10) / 10,
        };
    }
    async getMachineKpisReporting(machineId, period) {
        const machine = await this.prisma.machine.findUnique({
            where: { id: machineId },
        });
        if (!machine)
            throw new common_1.NotFoundException(`Machine #${machineId} introuvable`);
        const { periodStart, periodEnd } = this.getPeriodDates(period);
        if (period === 'month' || period === 'quarter') {
            const snapshot = await this.prisma.kpiSnapshot.findFirst({
                where: {
                    machineId,
                    period,
                    periodStart: { gte: periodStart },
                },
                orderBy: { createdAt: 'desc' },
            });
            if (snapshot) {
                return {
                    mtta: snapshot.mtta,
                    mttr: snapshot.mttr,
                    mtbf: snapshot.mtbf,
                    availability: snapshot.availability,
                    alertCount: snapshot.alertCount,
                    periodStart: snapshot.periodStart,
                    periodEnd: snapshot.periodEnd,
                };
            }
        }
        const alerts = await this.prisma.alert.findMany({
            where: {
                machineName: machine.nom,
                createdAt: {
                    gte: periodStart,
                    lte: periodEnd,
                },
            },
        });
        const kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
        return {
            ...kpis,
            periodStart,
            periodEnd,
        };
    }
    async getMachineKpisMaintenance(machineId) {
        const machine = await this.prisma.machine.findUnique({
            where: { id: machineId },
        });
        if (!machine)
            throw new common_1.NotFoundException(`Machine #${machineId} introuvable`);
        const alerts = await this.prisma.alert.findMany({
            where: { machineName: machine.nom },
            orderBy: { createdAt: 'desc' },
        });
        const hasOpenIncident = alerts.some(a => a.statut === client_1.AlertStatus.DECLENCHEE || a.statut === client_1.AlertStatus.EN_COURS);
        const result = (0, kpi_1.calculateMaintenanceKpis)(alerts);
        if (hasOpenIncident) {
            return {
                ...result,
                mttr: null,
                availability: null,
            };
        }
        return result;
    }
    async generateKpiSnapshots() {
        const machines = await this.prisma.machine.findMany({
            where: { isActive: true },
        });
        const periods = [
            'day',
            'week',
            'month',
            'quarter',
        ];
        for (const machine of machines) {
            for (const period of periods) {
                await this.generateSnapshotForMachine(machine.id, machine.nom, period);
            }
        }
        return { message: 'Snapshots generated successfully' };
    }
    async generateSnapshotForMachine(machineId, machineName, period) {
        const { periodStart, periodEnd } = this.getPeriodDatesForSnapshot(period);
        const alerts = await this.prisma.alert.findMany({
            where: {
                machineName,
                createdAt: {
                    gte: periodStart,
                    lte: periodEnd,
                },
            },
        });
        const kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
        await this.prisma.kpiSnapshot.upsert({
            where: {
                machineId_period_periodStart: {
                    machineId,
                    period,
                    periodStart,
                },
            },
            create: {
                machineId,
                period,
                periodStart,
                periodEnd,
                mtta: kpis.mtta,
                mttr: kpis.mttr,
                mtbf: kpis.mtbf,
                availability: kpis.availability,
                alertCount: kpis.alertCount,
            },
            update: {
                mtta: kpis.mtta,
                mttr: kpis.mttr,
                mtbf: kpis.mtbf,
                availability: kpis.availability,
                alertCount: kpis.alertCount,
            },
        });
    }
    getPeriodDates(period) {
        const now = new Date();
        const periodEnd = new Date(now);
        const periodStart = new Date(now);
        switch (period) {
            case 'day':
                periodStart.setHours(0, 0, 0, 0);
                break;
            case 'week':
                periodStart.setDate(periodStart.getDate() - 7);
                break;
            case 'month':
                periodStart.setDate(periodStart.getDate() - 30);
                break;
            case 'quarter':
                periodStart.setDate(periodStart.getDate() - 90);
                break;
        }
        return { periodStart, periodEnd };
    }
    getPeriodDatesForSnapshot(period) {
        const now = new Date();
        const periodEnd = new Date(now);
        periodEnd.setHours(23, 59, 59, 999);
        const periodStart = new Date(now);
        switch (period) {
            case 'day':
                periodStart.setHours(0, 0, 0, 0);
                break;
            case 'week':
                periodStart.setDate(periodStart.getDate() - 7);
                periodStart.setHours(0, 0, 0, 0);
                break;
            case 'month':
                periodStart.setDate(periodStart.getDate() - 30);
                periodStart.setHours(0, 0, 0, 0);
                break;
            case 'quarter':
                periodStart.setDate(periodStart.getDate() - 90);
                periodStart.setHours(0, 0, 0, 0);
                break;
        }
        return { periodStart, periodEnd };
    }
    async createEscalade(alertId, niveau, message) {
        const alert = await this.findOne(alertId);
        const existingEscalade = await this.prisma.escalade.findFirst({
            where: {
                alertId,
                niveau,
            },
        });
        if (existingEscalade) {
            return existingEscalade;
        }
        const escalade = await this.prisma.escalade.create({
            data: {
                alertId,
                niveau,
                message: message || `Escalade vers ${niveau}`,
            },
        });
        this.gateway.emitStatutChange({ ...alert, escalade: true, escaladeNiveau: niveau });
        return escalade;
    }
    async getEscalades(alertId) {
        return this.prisma.escalade.findMany({
            where: { alertId },
            orderBy: { notifiedAt: 'asc' },
        });
    }
    async saveKpiSnapshotAfterResolution(machineName) {
        try {
            const machine = await this.prisma.machine.findFirst({
                where: {
                    OR: [
                        { nom: machineName },
                        { nom: { equals: machineName, mode: 'insensitive' } },
                    ],
                },
            });
            if (!machine) {
                console.warn(`Machine non trouvée pour KPI snapshot: ${machineName}`);
                return null;
            }
            const now = new Date();
            const periodStart = new Date(now);
            periodStart.setHours(0, 0, 0, 0);
            const periodEnd = new Date(now);
            periodEnd.setHours(23, 59, 59, 999);
            const alerts = await this.prisma.alert.findMany({
                where: {
                    machineName,
                    createdAt: {
                        gte: periodStart,
                        lte: periodEnd,
                    },
                },
            });
            const kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
            const snapshot = await this.prisma.kpiSnapshot.upsert({
                where: {
                    machineId_period_periodStart: {
                        machineId: machine.id,
                        period: 'day',
                        periodStart,
                    },
                },
                create: {
                    machineId: machine.id,
                    period: 'day',
                    periodStart,
                    periodEnd,
                    mtta: kpis.mtta,
                    mttr: kpis.mttr,
                    mtbf: kpis.mtbf,
                    availability: kpis.availability,
                    alertCount: kpis.alertCount,
                },
                update: {
                    mtta: kpis.mtta,
                    mttr: kpis.mttr,
                    mtbf: kpis.mtbf,
                    availability: kpis.availability,
                    alertCount: kpis.alertCount,
                },
            });
            console.log(` KPI Snapshot sauvegardé pour ${machineName}`);
            return snapshot;
        }
        catch (error) {
            console.error(`Erreur sauvegarde KPI snapshot:`);
            return null;
        }
    }
    async saveAllKpiSnapshots(machineName) {
        const nameVariants = [
            machineName,
            machineName.replace(/_/g, ' '),
            machineName.replace(/ /g, '_'),
            machineName.replace(/_0(\d)/g, ' $1'),
            machineName.replace(/ 0(\d)/g, ' $1'),
        ];
        const machine = await this.prisma.machine.findFirst({
            where: { nom: { in: nameVariants } },
        });
        if (!machine) {
            console.warn(`Machine non trouvée: ${machineName} (variants essayés: ${nameVariants.join(', ')})`);
            return;
        }
        console.log(`✅ Machine trouvée: ${machine.nom}`);
        const periods = [
            'day', 'week', 'month', 'quarter',
        ];
        for (const period of periods) {
            const { periodStart, periodEnd } = this.getPeriodDatesForSnapshot(period);
            const alerts = await this.prisma.alert.findMany({
                where: {
                    machineName: { in: nameVariants },
                    createdAt: { gte: periodStart, lte: periodEnd },
                },
            });
            const kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
            await this.prisma.kpiSnapshot.upsert({
                where: {
                    machineId_period_periodStart: {
                        machineId: machine.id,
                        period,
                        periodStart,
                    },
                },
                create: {
                    machineId: machine.id,
                    period,
                    periodStart,
                    periodEnd,
                    mtta: kpis.mtta,
                    mttr: kpis.mttr,
                    mtbf: kpis.mtbf,
                    availability: kpis.availability,
                    alertCount: kpis.alertCount,
                },
                update: {
                    mtta: kpis.mtta,
                    mttr: kpis.mttr,
                    mtbf: kpis.mtbf,
                    availability: kpis.availability,
                    alertCount: kpis.alertCount,
                },
            });
            console.log(`KPI Snapshot [${period}] sauvegardé pour ${machine.nom}`);
        }
    }
};
exports.AlertsService = AlertsService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_MIDNIGHT),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AlertsService.prototype, "handleDailyKpiSnapshot", null);
exports.AlertsService = AlertsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        alerts_gateway_1.AlertsGateway])
], AlertsService);
//# sourceMappingURL=alerts.service.js.map