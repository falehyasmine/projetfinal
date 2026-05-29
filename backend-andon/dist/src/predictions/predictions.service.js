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
exports.PredictionsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const DAY_LABELS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
let PredictionsService = class PredictionsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getIntelligentControlSummary(machineKey) {
        const machine = await this.findMachine(machineKey);
        if (!machine) {
            return {
                machine: null,
                latestPrediction: null,
                latestAnomaly: null,
                weeklyFailures: {
                    data: [],
                    total: 0,
                    peakDay: null,
                },
                updatedAt: new Date().toISOString(),
            };
        }
        const recentRows = await this.prisma.prediction.findMany({
            where: { machineId: machine.id },
            orderBy: { createdAt: 'desc' },
            take: 20,
        });
        const latestPrediction = recentRows.find((row) => !this.isAnomalyRow(row)) ?? null;
        const latestAnomaly = recentRows.find((row) => this.isAnomalyRow(row)) ?? null;
        const weeklyFailures = await this.getWeeklyFailures(machine.id);
        return {
            machine,
            latestPrediction,
            latestAnomaly,
            weeklyFailures,
            updatedAt: new Date().toISOString(),
        };
    }
    async findMachine(machineKey) {
        if (!machineKey) {
            return this.prisma.machine.findFirst({
                where: { isActive: true },
                include: { ligne: true },
                orderBy: { createdAt: 'asc' },
            });
        }
        const normalized = machineKey.replace(/_/g, ' ').trim();
        return this.prisma.machine.findFirst({
            where: {
                OR: [
                    { id: machineKey },
                    { nom: machineKey },
                    { nom: normalized },
                    { nom: { equals: machineKey, mode: client_1.Prisma.QueryMode.insensitive } },
                    { nom: { equals: normalized, mode: client_1.Prisma.QueryMode.insensitive } },
                ],
            },
            include: { ligne: true },
        });
    }
    async getWeeklyFailures(machineId) {
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        start.setDate(start.getDate() - 6);
        const rows = await this.prisma.prediction.findMany({
            where: {
                machineId,
                createdAt: { gte: start },
            },
            select: {
                createdAt: true,
                predictedClass: true,
                typePredit: true,
                trigger: true,
            },
        });
        const entries = [];
        const byKey = new Map();
        for (let i = 0; i < 7; i += 1) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            const key = this.buildDateKey(date);
            const entry = { day: DAY_LABELS[date.getDay()], count: 0, key };
            entries.push(entry);
            byKey.set(key, entry);
        }
        for (const row of rows) {
            if (!this.isFailure(row))
                continue;
            const key = this.buildDateKey(new Date(row.createdAt));
            const entry = byKey.get(key);
            if (entry)
                entry.count += 1;
        }
        const data = entries.map(({ day, count }) => ({ day, count }));
        const total = data.reduce((sum, item) => sum + item.count, 0);
        const peak = data.reduce((max, item) => (item.count > max.count ? item : max), data[0] ?? { day: '—', count: 0 });
        return {
            data,
            total,
            peakDay: data.length ? peak.day : null,
        };
    }
    isFailure(row) {
        const trigger = row.trigger?.toLowerCase() ?? '';
        if (trigger.includes('anomal'))
            return true;
        if (row.predictedClass != null) {
            return row.predictedClass !== 0;
        }
        if (!row.typePredit)
            return false;
        return row.typePredit !== 'Normal';
    }
    isAnomalyRow(row) {
        if (row.typePredit === 'ANOMALY')
            return true;
        const trigger = row.trigger?.toLowerCase() ?? '';
        if (trigger.includes('anomal'))
            return true;
        if (!row.details || typeof row.details !== 'object')
            return false;
        const details = row.details;
        if (details.is_anomaly === true)
            return true;
        if (details.anomaly_type || details.anomalyType)
            return true;
        if (details.anomaly_label || details.anomalyLabel)
            return true;
        if (details.anomaly_severity || details.severity)
            return true;
        return false;
    }
    buildDateKey(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }
};
exports.PredictionsService = PredictionsService;
exports.PredictionsService = PredictionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PredictionsService);
//# sourceMappingURL=predictions.service.js.map