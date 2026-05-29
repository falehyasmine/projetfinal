"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MqttService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const alerts_gateway_1 = require("../gateway/alerts.gateway");
const mqtt = __importStar(require("mqtt"));
const client_1 = require("@prisma/client");
const kpi_1 = require("../kpi");
let MqttService = class MqttService {
    constructor(prisma, gateway) {
        this.prisma = prisma;
        this.gateway = gateway;
    }
    onModuleInit() {
        this.client = mqtt.connect('mqtt://192.168.191.74:1883', {
            clientId: 'NestJS_Backend',
            keepalive: 60,
            reconnectPeriod: 3000,
        });
        this.client.on('connect', () => {
            console.log('[MQTT] Broker connecté');
            this.client.subscribe('andon/+/sensors');
            this.client.subscribe('andon/+/alert');
            this.client.subscribe('andon/+/status');
            this.client.subscribe('machine/prediction');
            this.client.subscribe('machine/anomaly');
            console.log('[MQTT] Abonné à andon/+/sensors');
            console.log('[MQTT] Abonné à andon/+/alert');
            console.log('[MQTT] Abonné à andon/+/status');
            console.log('[MQTT] Abonné à machine/prediction');
            console.log('[MQTT] Abonné à machine/anomaly');
        });
        this.client.on('message', async (topic, message) => {
            try {
                const payload = JSON.parse(message.toString());
                console.log(`[MQTT] ↓ ${topic}:`, payload);
                if (topic.includes('/sensors')) {
                    const machineId = payload.machineId ?? topic.split('/')[1];
                    const nomNormalise = machineId.replace(/_/g, ' ').trim();
                    const machine = await this.prisma.machine.findFirst({
                        where: {
                            OR: [
                                { id: machineId },
                                { nom: machineId },
                                { nom: nomNormalise },
                                { nom: { equals: nomNormalise, mode: 'insensitive' } },
                            ],
                        },
                    });
                    if (!machine) {
                        console.error(`[MQTT] Machine non trouvée : "${machineId}". ` +
                            `Vérifiez le nom dans la BDD (ex: "Machine 1").`);
                        return;
                    }
                    await this.prisma.sensorData.create({
                        data: {
                            machineId: machine.id,
                            airTempK: payload.airTempK ?? null,
                            machineTempK: payload.machineTempK ?? null,
                            motorRPM: payload.motorRPM ?? null,
                            toolWear: payload.toolWear ?? null,
                            torqueNm: payload.torqueNm ?? null,
                        },
                    });
                    console.log(`[MQTT] ✅ Capteurs sauvegardés pour : ${machine.nom}`);
                }
                if (topic.includes('machine/prediction')) {
                    const deviceId = payload.device_id ??
                        payload.deviceId ??
                        payload.machineId ??
                        payload.machine ??
                        'unknown';
                    const machine = await this.findMachineByDeviceId(deviceId);
                    if (!machine) {
                        console.warn(`[MQTT] Machine non trouvée pour prediction: "${deviceId}"`);
                        return;
                    }
                    const predictedClassRaw = payload.predicted_class ?? payload.predictedClass;
                    const predictedClass = Number.isFinite(predictedClassRaw)
                        ? Number(predictedClassRaw)
                        : parseInt(String(predictedClassRaw ?? '0'), 10);
                    const safeClass = Number.isFinite(predictedClass) ? predictedClass : 0;
                    const confidenceRaw = payload.confidence;
                    const confidence = Number.isFinite(confidenceRaw)
                        ? Number(confidenceRaw)
                        : confidenceRaw != null
                            ? parseFloat(String(confidenceRaw))
                            : null;
                    const predictedLabel = payload.predicted_label ??
                        payload.predictedLabel ??
                        this.toFailureLabel(safeClass);
                    await this.prisma.prediction.create({
                        data: {
                            machineId: machine.id,
                            score: confidence ?? 0,
                            typePredit: this.toFailureCode(safeClass),
                            niveau: this.toRiskLevel(safeClass, confidence),
                            predictedClass: Number.isFinite(safeClass) ? safeClass : undefined,
                            predictedLabel: predictedLabel ?? undefined,
                            confidence: Number.isFinite(confidence) ? confidence : undefined,
                            estimatedFailureAt: payload.estimated_failure_at ?? payload.estimatedFailureAt ?? undefined,
                            trigger: payload.trigger ?? undefined,
                            actionRequired: payload.action_required ?? payload.actionRequired ?? undefined,
                            probabilities: payload.probabilities ?? undefined,
                            modeFlags: payload.mode_flags ?? payload.modeFlags ?? undefined,
                            details: payload ?? undefined,
                        },
                    });
                    console.log(`[MQTT] ✅ Prediction sauvegardee pour : ${machine.nom}`);
                }
                if (topic.includes('machine/anomaly')) {
                    const deviceId = payload.device_id ??
                        payload.deviceId ??
                        payload.machineId ??
                        payload.machine ??
                        'unknown';
                    const machine = await this.findMachineByDeviceId(deviceId);
                    if (!machine) {
                        console.warn(`[MQTT] Machine non trouvée pour anomalie: "${deviceId}"`);
                        return;
                    }
                    const anomalyType = payload.anomaly_type ??
                        payload.anomalyType ??
                        payload.anomaly_label ??
                        payload.anomalyLabel ??
                        'Anomalie detectee';
                    const severity = payload.severity ?? payload.anomaly_severity ?? payload.anomalySeverity;
                    const anomalyScoreRaw = payload.anomaly_score ?? payload.anomalyScore;
                    const anomalyScore = Number.isFinite(anomalyScoreRaw)
                        ? Number(anomalyScoreRaw)
                        : anomalyScoreRaw != null
                            ? parseFloat(String(anomalyScoreRaw))
                            : null;
                    await this.prisma.prediction.create({
                        data: {
                            machineId: machine.id,
                            score: anomalyScore ?? 0,
                            typePredit: 'ANOMALY',
                            niveau: this.toAnomalyLevel(severity),
                            predictedClass: 0,
                            predictedLabel: anomalyType ?? undefined,
                            confidence: undefined,
                            estimatedFailureAt: undefined,
                            trigger: payload.trigger ?? anomalyType ?? 'Anomalie detectee',
                            actionRequired: payload.action_required ?? payload.actionRequired ?? undefined,
                            probabilities: undefined,
                            modeFlags: undefined,
                            details: payload ?? undefined,
                        },
                    });
                    console.log(`[MQTT] ✅ Anomalie sauvegardee pour : ${machine.nom}`);
                }
                if (topic.includes('/alert')) {
                    const machineRaw = payload.machine ?? topic.split('/')[1];
                    const nomNormalise = machineRaw.replace(/_/g, ' ').trim();
                    const machine = await this.prisma.machine.findFirst({
                        where: {
                            OR: [
                                { nom: machineRaw },
                                { nom: nomNormalise },
                                { nom: { equals: nomNormalise, mode: 'insensitive' } },
                            ],
                        },
                    });
                    const machineName = machine?.nom ?? nomNormalise;
                    if (payload.statut === 'ACTIVE') {
                        const priority = payload.type === 'CRITIQUE'
                            ? client_1.AlertPriority.CRITIQUE
                            : client_1.AlertPriority.ASSISTANCE;
                        const alert = await this.prisma.alert.create({
                            data: {
                                machineName,
                                ligneProduction: payload.ligne ?? 'Ligne 1',
                                failureCodeId: payload.failureCodeId ?? null,
                                priority,
                                statut: client_1.AlertStatus.DECLENCHEE,
                            },
                        });
                        this.gateway.emitNouvelleAlerte(alert);
                        console.log(`[MQTT] 🔴 Nouvelle alerte créée : ${machineName}`);
                    }
                    else if (payload.statut === 'INTERVENTION') {
                        const alerte = await this.prisma.alert.findFirst({
                            where: {
                                machineName,
                                statut: { in: [client_1.AlertStatus.DECLENCHEE, client_1.AlertStatus.ACQUITTEE] },
                            },
                            orderBy: { createdAt: 'desc' },
                        });
                        if (alerte) {
                            const nomComplet = (payload.technicien ?? '')
                                .replace('Superviseur ', '')
                                .replace('Technicien ', '')
                                .trim();
                            const parts = nomComplet.split(' ');
                            const prenom = parts[0] ?? '';
                            const nom = parts[1] ?? '';
                            const technicien = await this.prisma.user.findFirst({
                                where: {
                                    AND: [
                                        { prenom: { contains: prenom, mode: 'insensitive' } },
                                        { nom: { contains: nom, mode: 'insensitive' } },
                                    ],
                                },
                            });
                            console.log(`[MQTT] Recherche technicien : prenom="${prenom}" nom="${nom}"`);
                            console.log(`[MQTT] Technicien trouvé : ${technicien?.prenom} ${technicien?.nom}`);
                            const updated = await this.prisma.alert.update({
                                where: { id: alerte.id },
                                data: {
                                    statut: client_1.AlertStatus.EN_COURS,
                                    acknowledgedAt: new Date(),
                                    startedAt: new Date(),
                                    technicienId: technicien?.id ?? null,
                                },
                            });
                            this.gateway.emitStatutChange(updated);
                            console.log(`[MQTT] 🔧 Intervention démarrée : ${machineName}`);
                        }
                        else {
                            console.warn(`[MQTT] Aucune alerte active trouvée pour : ${machineName}`);
                        }
                    }
                    else if (payload.statut === 'RESOLUE') {
                        const alerte = await this.prisma.alert.findFirst({
                            where: {
                                machineName,
                                statut: client_1.AlertStatus.EN_COURS,
                            },
                            orderBy: { createdAt: 'desc' },
                        });
                        if (alerte) {
                            const updated = await this.prisma.alert.update({
                                where: { id: alerte.id },
                                data: {
                                    statut: client_1.AlertStatus.RESOLUE,
                                    resolvedAt: new Date(),
                                },
                            });
                            this.gateway.emitStatutChange(updated);
                            const kpis = await this.calculerKpis(machineName);
                            this.gateway.emitKpisUpdate(kpis);
                            await this.saveKpiSnapshot(machineName);
                            console.log(`[MQTT] ✅ Alerte résolue : ${machineName}`);
                        }
                        else {
                            console.warn(`[MQTT] Aucune alerte EN_COURS trouvée pour : ${machineName}`);
                        }
                    }
                    else if (payload.statut === 'ESCALADE') {
                        console.log(`[MQTT] ⚠️ ESCALADE détectée : ${machineName}`);
                        const alerte = await this.prisma.alert.findFirst({
                            where: {
                                machineName,
                                statut: { in: [client_1.AlertStatus.DECLENCHEE, client_1.AlertStatus.ACQUITTEE, client_1.AlertStatus.EN_COURS] },
                            },
                            orderBy: { createdAt: 'desc' },
                        });
                        if (alerte) {
                            const elapsedMinutes = (Date.now() - new Date(alerte.createdAt).getTime()) / 60000;
                            const configs = await this.getEscaladeConfig();
                            const target = this.resolveEscaladeNiveau(elapsedMinutes, configs);
                            if (!target) {
                                console.log(`[MQTT] Aucune escalade a appliquer (temps ecoule: ${Math.round(elapsedMinutes)} min)`);
                                return;
                            }
                            const { niveau, delaiMinutes } = target;
                            const existingEscalade = await this.prisma.escalade.findFirst({
                                where: { alertId: alerte.id, niveau },
                            });
                            if (!existingEscalade) {
                                await this.prisma.escalade.create({
                                    data: {
                                        alertId: alerte.id,
                                        niveau,
                                        message: `Escalade automatique vers ${niveau} apres ${Math.round(elapsedMinutes)} minutes (seuil ${delaiMinutes} min)`,
                                    },
                                });
                                console.log(`[MQTT] 📝 Escalade enregistrée : ${niveau} pour alerte ${alerte.id}`);
                            }
                            this.gateway.emitStatutChange({ ...alerte, escalade: true, escaladeNiveau: niveau });
                        }
                        else {
                            console.warn(`[MQTT] Aucune alerte active trouvée pour escalade : ${machineName}`);
                        }
                    }
                }
                if (topic.includes('/status')) {
                    console.log(`[MQTT] Machine ${payload.machine} : ${payload.status}`);
                }
            }
            catch (e) {
                const errorMessage = e instanceof Error ? e.message : String(e);
                console.error('[MQTT] Erreur parsing:', errorMessage);
            }
        });
        this.client.on('error', (err) => {
            console.error('[MQTT] Erreur:', err.message);
        });
        this.client.on('reconnect', () => {
            console.log('[MQTT] Reconnexion...');
        });
    }
    buildMachineNameVariants(rawId) {
        const variants = new Set();
        const cleaned = rawId.replace(/^esp32[_-]?/i, '').trim();
        const add = (value) => {
            if (!value)
                return;
            const trimmed = value.trim();
            if (trimmed)
                variants.add(trimmed);
        };
        for (const base of [rawId, cleaned]) {
            add(base);
            add(base.replace(/_/g, ' '));
            add(base.replace(/ /g, '_'));
            add(base.replace(/_0(\d)/g, ' $1'));
            add(base.replace(/ 0(\d)/g, ' $1'));
        }
        return Array.from(variants);
    }
    async findMachineByDeviceId(rawId) {
        if (!rawId)
            return null;
        const variants = this.buildMachineNameVariants(rawId);
        return this.prisma.machine.findFirst({
            where: {
                OR: [
                    { id: rawId },
                    ...variants.map((name) => ({ nom: name })),
                    ...variants.map((name) => ({
                        nom: { equals: name, mode: client_1.Prisma.QueryMode.insensitive },
                    })),
                ],
            },
        });
    }
    toFailureCode(predictedClass) {
        const map = ['Normal', 'TWF', 'HDF', 'PWF', 'OSF', 'RNF'];
        return map[predictedClass] ?? 'Unknown';
    }
    toFailureLabel(predictedClass) {
        const map = [
            'Normal',
            'TWF - Tool Wear Failure (Usure outil)',
            'HDF - Heat Dissipation Failure (Surchauffe)',
            'PWF - Power Failure (Panne puissance)',
            'OSF - Overstrain Failure (Surcharge mecanique)',
            'RNF - Random Failure (Defaut aleatoire)',
        ];
        return map[predictedClass] ?? 'Unknown';
    }
    toRiskLevel(predictedClass, confidence) {
        if (predictedClass === 0)
            return 'LOW';
        if (confidence == null || Number.isNaN(confidence))
            return 'MEDIUM';
        if (confidence >= 0.8)
            return 'HIGH';
        if (confidence >= 0.6)
            return 'MEDIUM';
        return 'LOW';
    }
    toAnomalyLevel(severity) {
        if (!severity)
            return 'MEDIUM';
        const normalized = severity.toString().toUpperCase();
        if (normalized.includes('CRITIQUE'))
            return 'HIGH';
        if (normalized.includes('HAUTE'))
            return 'HIGH';
        if (normalized.includes('MOYENNE'))
            return 'MEDIUM';
        if (normalized.includes('MODEREE'))
            return 'MEDIUM';
        return 'LOW';
    }
    async calculerKpis(machineName) {
        const alertes = await this.prisma.alert.findMany({
            where: { machineName, statut: client_1.AlertStatus.RESOLUE },
        });
        const mttaList = alertes
            .filter(a => a.acknowledgedAt)
            .map(a => (a.acknowledgedAt.getTime() - a.createdAt.getTime()) / 1000 / 60);
        const mtta = mttaList.length > 0
            ? mttaList.reduce((a, b) => a + b, 0) / mttaList.length
            : 0;
        const mttrList = alertes
            .filter(a => a.startedAt && a.resolvedAt)
            .map(a => (a.resolvedAt.getTime() - a.startedAt.getTime()) / 1000 / 60);
        const mttr = mttrList.length > 0
            ? mttrList.reduce((a, b) => a + b, 0) / mttrList.length
            : 0;
        const dates = alertes.map(a => a.createdAt.getTime()).sort();
        const mtbfList = [];
        for (let i = 1; i < dates.length; i++) {
            mtbfList.push((dates[i] - dates[i - 1]) / 1000 / 60);
        }
        const mtbf = mtbfList.length > 0
            ? mtbfList.reduce((a, b) => a + b, 0) / mtbfList.length
            : 0;
        const totalTime = 24 * 60;
        const downTime = mttrList.reduce((a, b) => a + b, 0);
        const availability = ((totalTime - downTime) / totalTime) * 100;
        return {
            machineName,
            mtta: `${mtta.toFixed(2)} min`,
            mttr: `${mttr.toFixed(2)} min`,
            mtbf: `${mtbf.toFixed(2)} min`,
            availability: `${availability.toFixed(2)} %`,
            totalAlertes: alertes.length,
        };
    }
    async saveKpiSnapshot(machineName) {
        try {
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
                console.warn(`[MQTT] Machine non trouvée pour KPI snapshot: ${machineName} (variants: ${nameVariants.join(', ')})`);
                return;
            }
            const periods = [
                'day', 'week', 'month', 'quarter',
            ];
            for (const period of periods) {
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
                console.log(`[MQTT] ✅ KPI Snapshot [${period}] sauvegardé pour ${machine.nom}`);
            }
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            console.error(`[MQTT] Erreur sauvegarde KPI snapshot:`, errorMessage);
        }
    }
    async getEscaladeConfig() {
        const defaults = [
            { niveau: client_1.EscaladeNiveau.TECHNICIEN, delaiMinutes: 0 },
            { niveau: client_1.EscaladeNiveau.SUPERVISEUR, delaiMinutes: 5 },
            { niveau: client_1.EscaladeNiveau.ADMIN, delaiMinutes: 15 },
        ];
        try {
            const configs = await this.prisma.escaladeConfig.findMany();
            if (!configs.length)
                return defaults;
            return defaults.map((fallback) => {
                const found = configs.find((cfg) => cfg.niveau === fallback.niveau);
                return {
                    niveau: fallback.niveau,
                    delaiMinutes: found?.delaiMinutes ?? fallback.delaiMinutes,
                };
            });
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            console.warn(`[MQTT] Impossible de charger les delais d'escalade: ${errorMessage}`);
            return defaults;
        }
    }
    resolveEscaladeNiveau(elapsedMinutes, configs) {
        let selected = null;
        for (const config of configs) {
            if (elapsedMinutes >= config.delaiMinutes) {
                selected = config;
            }
        }
        return selected;
    }
    onModuleDestroy() {
        this.client.end();
    }
};
exports.MqttService = MqttService;
exports.MqttService = MqttService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        alerts_gateway_1.AlertsGateway])
], MqttService);
//# sourceMappingURL=mqtt.service.js.map