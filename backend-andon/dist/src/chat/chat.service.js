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
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ChatService = class ChatService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createSession(userId) {
        return this.prisma.chatSession.create({
            data: { userId },
        });
    }
    async addMessage(sessionId, role, content) {
        return this.prisma.chatMessage.create({
            data: { sessionId, role, content },
        });
    }
    async getSessionMessages(sessionId) {
        return this.prisma.chatMessage.findMany({
            where: { sessionId },
            orderBy: { createdAt: 'asc' },
        });
    }
    async getOrCreateSession(userId) {
        const existingSession = await this.prisma.chatSession.findFirst({
            where: {
                userId,
                updatedAt: {
                    gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
                },
            },
            orderBy: { updatedAt: 'desc' },
        });
        if (existingSession) {
            return existingSession;
        }
        return this.prisma.chatSession.create({
            data: { userId },
        });
    }
    async answerQuestion(question, userId) {
        try {
            const session = await this.getOrCreateSession(userId);
            await this.addMessage(session.id, 'user', question);
            const [machines, alerts, users, failureCodes, lignes, sensorData, predictions, escalades,] = await Promise.all([
                this.prisma.machine.findMany({
                    include: { ligne: true },
                    orderBy: { nom: 'asc' },
                }),
                this.prisma.alert.findMany({
                    take: 100,
                    orderBy: { createdAt: 'desc' },
                    include: {
                        technicien: { select: { nom: true, prenom: true, role: true } },
                        failureCode: true,
                        escalades: true,
                    },
                }),
                this.prisma.user.findMany({
                    select: {
                        id: true,
                        nom: true,
                        prenom: true,
                        email: true,
                        role: true,
                        poste: true,
                        ligneAffectee: true,
                        isActive: true,
                        createdAt: true,
                    },
                }),
                this.prisma.failureCode.findMany({
                    where: { isActive: true },
                    include: {
                        _count: { select: { alerts: true } },
                        alerts: {
                            take: 10,
                            orderBy: { createdAt: 'desc' },
                            select: {
                                id: true,
                                machineName: true,
                                statut: true,
                                priority: true,
                                createdAt: true,
                                resolvedAt: true,
                                descriptionResolution: true,
                            },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                }),
                this.prisma.ligneProduction.findMany({
                    include: { machines: true },
                }),
                this.prisma.sensorData.findMany({
                    take: 50,
                    orderBy: { createdAt: 'desc' },
                    include: {
                        machine: {
                            select: {
                                nom: true,
                                ligne: { select: { nom: true } },
                            },
                        },
                    },
                }),
                this.prisma.prediction.findMany({
                    take: 30,
                    orderBy: { createdAt: 'desc' },
                    include: {
                        machine: {
                            select: {
                                nom: true,
                                ligne: { select: { nom: true } },
                            },
                        },
                    },
                }),
                this.prisma.escalade.findMany({
                    take: 30,
                    orderBy: { notifiedAt: 'desc' },
                    include: {
                        alert: {
                            select: {
                                machineName: true,
                                ligneProduction: true,
                                statut: true,
                                priority: true,
                            },
                        },
                    },
                }),
            ]);
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const alertsByStatus = {
                DECLENCHEE: alerts.filter((a) => a.statut === 'DECLENCHEE').length,
                ACQUITTEE: alerts.filter((a) => a.statut === 'ACQUITTEE').length,
                INTERVENTION: alerts.filter((a) => a.statut === 'INTERVENTION').length,
                EN_COURS: alerts.filter((a) => a.statut === 'EN_COURS').length,
                RESOLUE: alerts.filter((a) => a.statut === 'RESOLUE').length,
                ANNULEE: alerts.filter((a) => a.statut === 'ANNULEE').length,
            };
            const alertsByPriority = {
                CRITIQUE: alerts.filter((a) => a.priority === 'CRITIQUE').length,
                MAJEURE: alerts.filter((a) => a.priority === 'MAJEURE').length,
                MINEURE: alerts.filter((a) => a.priority === 'MINEURE').length,
                INFO: alerts.filter((a) => a.priority === 'INFO').length,
                ASSISTANCE: alerts.filter((a) => a.priority === 'ASSISTANCE').length,
            };
            const activeAlerts = alerts.filter((a) => ['DECLENCHEE', 'ACQUITTEE', 'INTERVENTION', 'EN_COURS'].includes(a.statut));
            const resolvedToday = alerts.filter((a) => a.statut === 'RESOLUE' && a.resolvedAt && new Date(a.resolvedAt) >= today);
            const resolvedAlerts = alerts.filter((a) => a.resolvedAt && a.createdAt);
            const avgResolutionTime = resolvedAlerts.length > 0
                ? resolvedAlerts.reduce((acc, a) => {
                    return acc + (new Date(a.resolvedAt).getTime() - new Date(a.createdAt).getTime()) / 60000;
                }, 0) / resolvedAlerts.length
                : 0;
            const acknowledgedAlerts = alerts.filter((a) => a.acknowledgedAt && a.createdAt);
            const avgResponseTime = acknowledgedAlerts.length > 0
                ? acknowledgedAlerts.reduce((acc, a) => {
                    return acc + (new Date(a.acknowledgedAt).getTime() - new Date(a.createdAt).getTime()) / 60000;
                }, 0) / acknowledgedAlerts.length
                : 0;
            const alertsByMachine = alerts.reduce((acc, a) => {
                acc[a.machineName] = (acc[a.machineName] || 0) + 1;
                return acc;
            }, {});
            const alertsByLine = alerts.reduce((acc, a) => {
                acc[a.ligneProduction] = (acc[a.ligneProduction] || 0) + 1;
                return acc;
            }, {});
            const technicianPerformance = users
                .filter((u) => u.role === 'TECHNICIEN')
                .map((tech) => {
                const techAlerts = alerts.filter((a) => a.technicien &&
                    `${a.technicien.prenom} ${a.technicien.nom}` === `${tech.prenom} ${tech.nom}`);
                const resolved = techAlerts.filter((a) => a.statut === 'RESOLUE');
                return {
                    name: `${tech.prenom} ${tech.nom}`,
                    position: tech.poste,
                    line: tech.ligneAffectee,
                    totalInterventions: techAlerts.length,
                    resolvedCount: resolved.length,
                    successRate: techAlerts.length > 0
                        ? Math.round((resolved.length / techAlerts.length) * 100)
                        : 0,
                };
            });
            const isAnomalyRow = (row) => {
                if (row?.typePredit === 'ANOMALY')
                    return true;
                const trigger = row?.trigger?.toLowerCase?.() ?? '';
                if (trigger.includes('anomal'))
                    return true;
                const details = row?.details;
                if (!details || typeof details !== 'object')
                    return false;
                if (details.is_anomaly === true)
                    return true;
                if (details.anomaly_type || details.anomalyType)
                    return true;
                if (details.anomaly_label || details.anomalyLabel)
                    return true;
                if (details.anomaly_severity || details.severity)
                    return true;
                return false;
            };
            const anomalyRows = predictions.filter((p) => isAnomalyRow(p));
            const predictionRows = predictions.filter((p) => !isAnomalyRow(p));
            const highRiskPredictions = predictionRows.filter((p) => p.niveau === 'HIGH');
            const mediumRiskPredictions = predictionRows.filter((p) => p.niveau === 'MEDIUM');
            const context = {
                currentDateTime: now.toISOString(),
                currentDateFormatted: now.toLocaleDateString('fr-FR', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                }),
                machines: {
                    total: machines.length,
                    active: machines.filter((m) => m.isActive).length,
                    inactive: machines.filter((m) => !m.isActive).length,
                    list: machines.map((m) => ({
                        name: m.nom,
                        line: m.ligne?.nom,
                        active: m.isActive,
                        description: m.description,
                    })),
                },
                productionLines: {
                    total: lignes.length,
                    active: lignes.filter((l) => l.isActive).length,
                    list: lignes.map((l) => ({
                        name: l.nom,
                        description: l.description,
                        machineCount: l.machines.length,
                        active: l.isActive,
                        machines: l.machines.map((m) => m.nom),
                    })),
                },
                alerts: {
                    total: alerts.length,
                    active: activeAlerts.length,
                    resolvedToday: resolvedToday.length,
                    byStatus: alertsByStatus,
                    byPriority: alertsByPriority,
                    byMachine: alertsByMachine,
                    byLine: alertsByLine,
                    performance: {
                        avgResponseTimeMinutes: Math.round(avgResponseTime * 10) / 10,
                        avgResolutionTimeMinutes: Math.round(avgResolutionTime * 10) / 10,
                        avgResolutionTimeFormatted: avgResolutionTime > 60
                            ? `${Math.floor(avgResolutionTime / 60)}h ${Math.round(avgResolutionTime % 60)}min`
                            : `${Math.round(avgResolutionTime)} minutes`,
                    },
                    recentAlerts: alerts.slice(0, 15).map((a) => ({
                        id: a.id.substring(0, 8),
                        machine: a.machineName,
                        line: a.ligneProduction,
                        status: a.statut,
                        priority: a.priority,
                        createdAt: new Date(a.createdAt).toLocaleString('fr-FR'),
                        technician: a.technicien
                            ? `${a.technicien.prenom} ${a.technicien.nom}`
                            : 'Non assigné',
                        failureCode: a.failureCode?.code || 'N/A',
                        resolution: a.descriptionResolution,
                        hasEscalation: a.escalades && a.escalades.length > 0,
                    })),
                    criticalActive: activeAlerts.filter((a) => a.priority === 'CRITIQUE'),
                },
                users: {
                    total: users.length,
                    active: users.filter((u) => u.isActive).length,
                    byRole: users.reduce((acc, u) => {
                        acc[u.role] = (acc[u.role] || 0) + 1;
                        return acc;
                    }, {}),
                    technicians: technicianPerformance,
                    operators: users
                        .filter((u) => u.role === 'OPERATEUR')
                        .map((u) => ({ name: `${u.prenom} ${u.nom}`, line: u.ligneAffectee, active: u.isActive })),
                    supervisors: users
                        .filter((u) => u.role === 'SUPERVISEUR')
                        .map((u) => ({ name: `${u.prenom} ${u.nom}`, line: u.ligneAffectee })),
                },
                failureCodes: {
                    total: failureCodes.length,
                    list: failureCodes.map((fc) => ({
                        code: fc.code,
                        description: fc.description,
                        criticality: fc.niveauCriticite,
                        alertCount: fc._count.alerts,
                        recentAlerts: fc.alerts.slice(0, 5).map((a) => ({
                            machine: a.machineName,
                            status: a.statut,
                            date: new Date(a.createdAt).toLocaleDateString('fr-FR'),
                            resolution: a.descriptionResolution,
                        })),
                    })),
                    mostFrequent: failureCodes
                        .sort((a, b) => b._count.alerts - a._count.alerts)
                        .slice(0, 5)
                        .map((fc) => ({ code: fc.code, count: fc._count.alerts })),
                },
                sensorData: {
                    recentReadings: sensorData.slice(0, 10).map((s) => ({
                        machine: s.machine?.nom,
                        line: s.machine?.ligne?.nom,
                        temperature: s.temperature,
                        vibration: s.vibration,
                        humidity: s.humidity,
                        pressure: s.pressure,
                        timestamp: new Date(s.createdAt).toLocaleString('fr-FR'),
                    })),
                    averages: {
                        temperature: sensorData.length > 0
                            ? Math.round(sensorData.reduce((acc, s) => acc + (s.temperature || 0), 0) / sensorData.length * 10) / 10
                            : 0,
                        vibration: sensorData.length > 0
                            ? Math.round(sensorData.reduce((acc, s) => acc + (s.vibration || 0), 0) / sensorData.length * 100) / 100
                            : 0,
                    },
                },
                predictions: {
                    total: predictionRows.length,
                    highRisk: highRiskPredictions.length,
                    mediumRisk: mediumRiskPredictions.length,
                    highRiskMachines: highRiskPredictions.map((p) => ({
                        machine: p.machine?.nom,
                        line: p.machine?.ligne?.nom,
                        probability: p.confidence ?? p.score,
                        timestamp: new Date(p.createdAt).toLocaleString('fr-FR'),
                    })),
                },
                anomalies: {
                    total: anomalyRows.length,
                    recent: anomalyRows.slice(0, 10).map((p) => ({
                        machine: p.machine?.nom,
                        line: p.machine?.ligne?.nom,
                        type: p.details?.anomaly_type ??
                            p.details?.anomalyType ??
                            p.details?.anomaly_label ??
                            p.details?.anomalyLabel ??
                            p.predictedLabel ??
                            p.trigger ??
                            'Unknown',
                        severity: p.details?.severity ??
                            p.details?.anomaly_severity ??
                            p.details?.anomalySeverity ??
                            p.niveau ??
                            'Unknown',
                        score: p.score ?? null,
                        timestamp: new Date(p.createdAt).toLocaleString('fr-FR'),
                    })),
                },
                escalations: {
                    total: escalades.length,
                    recent: escalades.slice(0, 10).map((e) => ({
                        level: e.niveau,
                        machine: e.alert?.machineName,
                        line: e.alert?.ligneProduction,
                        status: e.alert?.statut,
                        notifiedAt: new Date(e.notifiedAt).toLocaleString('fr-FR'),
                    })),
                },
            };
            const groqApiKey = process.env.GROQ_API_KEY;
            if (!groqApiKey)
                throw new Error('GROQ_API_KEY is not configured');
            const MAX_CONTEXT_CHARS = 32000;
            const MAX_LIST_ITEMS = 8;
            const MAX_RECENT_ALERTS = 8;
            const MAX_FAILURE_CODES = 8;
            const MAX_FAILURE_ALERTS = 3;
            const MAX_SENSOR_READINGS = 6;
            const MAX_PREDICTIONS = 6;
            const MAX_ESCALATIONS = 6;
            const MAX_CRITICAL_ALERTS = 6;
            const buildCompactContext = (ctx) => ({
                currentDateTime: ctx.currentDateTime,
                currentDateFormatted: ctx.currentDateFormatted,
                machines: {
                    ...ctx.machines,
                    list: ctx.machines.list.slice(0, MAX_LIST_ITEMS),
                },
                productionLines: {
                    ...ctx.productionLines,
                    list: ctx.productionLines.list.slice(0, MAX_LIST_ITEMS),
                },
                alerts: {
                    ...ctx.alerts,
                    recentAlerts: ctx.alerts.recentAlerts.slice(0, MAX_RECENT_ALERTS),
                    criticalActive: ctx.alerts.criticalActive
                        .slice(0, MAX_CRITICAL_ALERTS)
                        .map((a) => ({
                        id: a.id?.substring ? a.id.substring(0, 8) : a.id,
                        machine: a.machineName,
                        line: a.ligneProduction,
                        status: a.statut,
                        priority: a.priority,
                        createdAt: new Date(a.createdAt).toLocaleString('fr-FR'),
                        technician: a.technicien
                            ? `${a.technicien.prenom} ${a.technicien.nom}`
                            : 'Non assigné',
                    })),
                },
                users: {
                    ...ctx.users,
                    technicians: ctx.users.technicians.slice(0, MAX_LIST_ITEMS),
                    operators: ctx.users.operators.slice(0, MAX_LIST_ITEMS),
                    supervisors: ctx.users.supervisors.slice(0, MAX_LIST_ITEMS),
                },
                failureCodes: {
                    ...ctx.failureCodes,
                    list: ctx.failureCodes.list.slice(0, MAX_FAILURE_CODES).map((fc) => ({
                        ...fc,
                        recentAlerts: fc.recentAlerts.slice(0, MAX_FAILURE_ALERTS),
                    })),
                    mostFrequent: ctx.failureCodes.mostFrequent.slice(0, MAX_LIST_ITEMS),
                },
                sensorData: {
                    ...ctx.sensorData,
                    recentReadings: ctx.sensorData.recentReadings.slice(0, MAX_SENSOR_READINGS),
                },
                predictions: {
                    ...ctx.predictions,
                    highRiskMachines: ctx.predictions.highRiskMachines.slice(0, MAX_PREDICTIONS),
                },
                anomalies: {
                    ...ctx.anomalies,
                    recent: ctx.anomalies.recent.slice(0, MAX_PREDICTIONS),
                },
                escalations: {
                    ...ctx.escalations,
                    recent: ctx.escalations.recent.slice(0, MAX_ESCALATIONS),
                },
            });
            let contextJson = JSON.stringify(context);
            if (contextJson.length > MAX_CONTEXT_CHARS) {
                contextJson = JSON.stringify(buildCompactContext(context));
            }
            const systemPrompt = `You are an expert AI assistant for the Andon production monitoring system.

YOUR ROLE:
Help operators, technicians and supervisors understand production status, analyze alerts, and make informed decisions.

IMPORTANT RULES:
1. Answer ONLY with data from the provided context - never invent data
2. Answer in ENGLISH in a professional and structured manner
3. DO NOT use emojis or icons in your responses
4. Structure responses with clear titles and bullet points
5. Highlight important numbers with asterisks **like this**
6. If information is not available, say so clearly
7. Be concise but complete

RESPONSE FORMAT:
- Start with a brief summary (1-2 lines)
- Use sections with **bold titles** or UPPERCASE
- Present data in bullet point lists
- End with recommendations if relevant

DATABASE CONTEXT:
${contextJson}`;
            const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${groqApiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: question },
                    ],
                    temperature: 0.3,
                    max_tokens: 2000,
                }),
            });
            if (!groqResponse.ok) {
                const error = await groqResponse.text();
                throw new Error(`Groq API error: ${error}`);
            }
            const groqData = await groqResponse.json();
            const answer = groqData.choices[0]?.message?.content || 'No response from AI.';
            await this.addMessage(session.id, 'assistant', answer);
            await this.prisma.chatSession.update({
                where: { id: session.id },
                data: { updatedAt: new Date() },
            });
            return {
                question,
                answer,
                sessionId: session.id,
                queryType: 'ai_powered',
                timestamp: new Date(),
            };
        }
        catch (error) {
            console.error('Error in answerQuestion:', error);
            try {
                const session = await this.getOrCreateSession(userId);
                await this.addMessage(session.id, 'user', question);
                await this.addMessage(session.id, 'assistant', `Error: ${error.message}`);
            }
            catch (saveError) {
                console.error('Failed to save error message to DB:', saveError);
            }
            return {
                question,
                answer: `Sorry, an error occurred: ${error.message}. Please try again.`,
                queryType: 'error',
                timestamp: new Date(),
            };
        }
    }
    async getUserSessions(userId) {
        return this.prisma.chatSession.findMany({
            where: { userId },
            orderBy: { updatedAt: 'desc' },
            include: {
                _count: { select: { messages: true } },
                messages: {
                    take: 1,
                    orderBy: { createdAt: 'desc' },
                    select: { content: true, createdAt: true },
                },
            },
        });
    }
    async getDatabaseContext() {
        const [machines, lignesProduction, alerts, users, failureCodes, sensorData, predictions, escalades, statsAlerts, statsUsers, statsMachines,] = await Promise.all([
            this.prisma.machine.findMany({ include: { ligne: true }, orderBy: { nom: 'asc' } }),
            this.prisma.ligneProduction.findMany({ include: { machines: true } }),
            this.prisma.alert.findMany({
                take: 100, orderBy: { createdAt: 'desc' },
                include: { technicien: { select: { nom: true, prenom: true, role: true } }, failureCode: true, escalades: true },
            }),
            this.prisma.user.findMany({
                select: { id: true, nom: true, prenom: true, email: true, role: true, poste: true, ligneAffectee: true, isActive: true, createdAt: true },
            }),
            this.prisma.failureCode.findMany({ where: { isActive: true }, include: { _count: { select: { alerts: true } } } }),
            this.prisma.sensorData.findMany({ take: 50, orderBy: { createdAt: 'desc' }, include: { machine: { select: { nom: true, ligne: { select: { nom: true } } } } } }),
            this.prisma.prediction.findMany({ take: 50, orderBy: { createdAt: 'desc' }, include: { machine: { select: { nom: true, ligne: { select: { nom: true } } } } } }),
            this.prisma.escalade.findMany({ take: 50, orderBy: { notifiedAt: 'desc' }, include: { alert: { select: { machineName: true, ligneProduction: true, statut: true } } } }),
            this.prisma.alert.groupBy({ by: ['statut'], _count: true }),
            this.prisma.user.groupBy({ by: ['role'], _count: true, where: { isActive: true } }),
            this.prisma.machine.groupBy({ by: ['ligneId'], _count: true, where: { isActive: true } }),
        ]);
        const totalAlerts = await this.prisma.alert.count();
        const alertsActives = await this.prisma.alert.count({ where: { statut: { in: ['DECLENCHEE', 'EN_COURS'] } } });
        return {
            timestamp: new Date().toISOString(),
            machines: { total: machines.length, actives: machines.filter((m) => m.isActive).length, data: machines },
            lignesProduction: { total: lignesProduction.length, actives: lignesProduction.filter((l) => l.isActive).length, data: lignesProduction },
            alerts: { total: totalAlerts, actives: alertsActives, recent: alerts, byStatus: statsAlerts },
            users: { total: users.length, actifs: users.filter((u) => u.isActive).length, data: users, byRole: statsUsers },
            failureCodes: { total: failureCodes.length, data: failureCodes },
            sensorData: { recent: sensorData },
            predictions: { recent: predictions, highRisk: predictions.filter((p) => p.niveau === 'HIGH').length },
            escalades: { recent: escalades },
            statistics: { machinesByLine: statsMachines },
        };
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ChatService);
//# sourceMappingURL=chat.service.js.map