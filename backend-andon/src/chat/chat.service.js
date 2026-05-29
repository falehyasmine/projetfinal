"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
var common_1 = require("@nestjs/common");
var ChatService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ChatService = _classThis = /** @class */ (function () {
        function ChatService_1(prisma) {
            this.prisma = prisma;
        }
        // ─── Session Management ───────────────────────────────────────────────────
        ChatService_1.prototype.createSession = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.chatSession.create({
                            data: { userId: userId },
                        })];
                });
            });
        };
        ChatService_1.prototype.addMessage = function (sessionId, role, content) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.chatMessage.create({
                            data: { sessionId: sessionId, role: role, content: content },
                        })];
                });
            });
        };
        ChatService_1.prototype.getSessionMessages = function (sessionId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.chatMessage.findMany({
                            where: { sessionId: sessionId },
                            orderBy: { createdAt: 'asc' },
                        })];
                });
            });
        };
        // ✅ Récupérer ou créer une session active pour un utilisateur
        ChatService_1.prototype.getOrCreateSession = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                var existingSession;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.chatSession.findFirst({
                                where: {
                                    userId: userId,
                                    updatedAt: {
                                        gte: new Date(Date.now() - 24 * 60 * 60 * 1000), // moins de 24h
                                    },
                                },
                                orderBy: { updatedAt: 'desc' },
                            })];
                        case 1:
                            existingSession = _a.sent();
                            if (existingSession) {
                                return [2 /*return*/, existingSession];
                            }
                            // Sinon créer une nouvelle session
                            return [2 /*return*/, this.prisma.chatSession.create({
                                    data: { userId: userId },
                                })];
                    }
                });
            });
        };
        // ─── Main Answer Method (with Prisma saving) ─────────────────────────────
        ChatService_1.prototype.answerQuestion = function (question, userId) {
            return __awaiter(this, void 0, void 0, function () {
                var session, _a, machines, alerts_1, users, failureCodes, lignes, sensorData, predictions, escalades, now, today_1, alertsByStatus, alertsByPriority, activeAlerts, resolvedToday, resolvedAlerts, avgResolutionTime, acknowledgedAlerts, avgResponseTime, alertsByMachine, alertsByLine, technicianPerformance, isAnomalyRow_1, anomalyRows, predictionRows, highRiskPredictions, mediumRiskPredictions, context, groqApiKey, MAX_CONTEXT_CHARS, MAX_LIST_ITEMS_1, MAX_RECENT_ALERTS_1, MAX_FAILURE_CODES_1, MAX_FAILURE_ALERTS_1, MAX_SENSOR_READINGS_1, MAX_PREDICTIONS_1, MAX_ESCALATIONS_1, MAX_CRITICAL_ALERTS_1, buildCompactContext, contextJson, systemPrompt, groqResponse, error, groqData, answer, error_1, session, saveError_1;
                var _b, _c;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            _d.trys.push([0, 10, , 17]);
                            return [4 /*yield*/, this.getOrCreateSession(userId)];
                        case 1:
                            session = _d.sent();
                            // ✅ ÉTAPE 2 — Sauvegarder la question de l'utilisateur en base
                            return [4 /*yield*/, this.addMessage(session.id, 'user', question)];
                        case 2:
                            // ✅ ÉTAPE 2 — Sauvegarder la question de l'utilisateur en base
                            _d.sent();
                            return [4 /*yield*/, Promise.all([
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
                                ])];
                        case 3:
                            _a = _d.sent(), machines = _a[0], alerts_1 = _a[1], users = _a[2], failureCodes = _a[3], lignes = _a[4], sensorData = _a[5], predictions = _a[6], escalades = _a[7];
                            now = new Date();
                            today_1 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                            alertsByStatus = {
                                DECLENCHEE: alerts_1.filter(function (a) { return a.statut === 'DECLENCHEE'; }).length,
                                ACQUITTEE: alerts_1.filter(function (a) { return a.statut === 'ACQUITTEE'; }).length,
                                INTERVENTION: alerts_1.filter(function (a) { return a.statut === 'INTERVENTION'; }).length,
                                EN_COURS: alerts_1.filter(function (a) { return a.statut === 'EN_COURS'; }).length,
                                RESOLUE: alerts_1.filter(function (a) { return a.statut === 'RESOLUE'; }).length,
                                ANNULEE: alerts_1.filter(function (a) { return a.statut === 'ANNULEE'; }).length,
                            };
                            alertsByPriority = {
                                CRITIQUE: alerts_1.filter(function (a) { return a.priority === 'CRITIQUE'; }).length,
                                MAJEURE: alerts_1.filter(function (a) { return a.priority === 'MAJEURE'; }).length,
                                MINEURE: alerts_1.filter(function (a) { return a.priority === 'MINEURE'; }).length,
                                INFO: alerts_1.filter(function (a) { return a.priority === 'INFO'; }).length,
                                ASSISTANCE: alerts_1.filter(function (a) { return a.priority === 'ASSISTANCE'; }).length,
                            };
                            activeAlerts = alerts_1.filter(function (a) {
                                return ['DECLENCHEE', 'ACQUITTEE', 'INTERVENTION', 'EN_COURS'].includes(a.statut);
                            });
                            resolvedToday = alerts_1.filter(function (a) {
                                return a.statut === 'RESOLUE' && a.resolvedAt && new Date(a.resolvedAt) >= today_1;
                            });
                            resolvedAlerts = alerts_1.filter(function (a) { return a.resolvedAt && a.createdAt; });
                            avgResolutionTime = resolvedAlerts.length > 0
                                ? resolvedAlerts.reduce(function (acc, a) {
                                    return acc + (new Date(a.resolvedAt).getTime() - new Date(a.createdAt).getTime()) / 60000;
                                }, 0) / resolvedAlerts.length
                                : 0;
                            acknowledgedAlerts = alerts_1.filter(function (a) { return a.acknowledgedAt && a.createdAt; });
                            avgResponseTime = acknowledgedAlerts.length > 0
                                ? acknowledgedAlerts.reduce(function (acc, a) {
                                    return acc + (new Date(a.acknowledgedAt).getTime() - new Date(a.createdAt).getTime()) / 60000;
                                }, 0) / acknowledgedAlerts.length
                                : 0;
                            alertsByMachine = alerts_1.reduce(function (acc, a) {
                                acc[a.machineName] = (acc[a.machineName] || 0) + 1;
                                return acc;
                            }, {});
                            alertsByLine = alerts_1.reduce(function (acc, a) {
                                acc[a.ligneProduction] = (acc[a.ligneProduction] || 0) + 1;
                                return acc;
                            }, {});
                            technicianPerformance = users
                                .filter(function (u) { return u.role === 'TECHNICIEN'; })
                                .map(function (tech) {
                                var techAlerts = alerts_1.filter(function (a) {
                                    return a.technicien &&
                                        "".concat(a.technicien.prenom, " ").concat(a.technicien.nom) === "".concat(tech.prenom, " ").concat(tech.nom);
                                });
                                var resolved = techAlerts.filter(function (a) { return a.statut === 'RESOLUE'; });
                                return {
                                    name: "".concat(tech.prenom, " ").concat(tech.nom),
                                    position: tech.poste,
                                    line: tech.ligneAffectee,
                                    totalInterventions: techAlerts.length,
                                    resolvedCount: resolved.length,
                                    successRate: techAlerts.length > 0
                                        ? Math.round((resolved.length / techAlerts.length) * 100)
                                        : 0,
                                };
                            });
                            isAnomalyRow_1 = function (row) {
                                var _a, _b, _c;
                                if ((row === null || row === void 0 ? void 0 : row.typePredit) === 'ANOMALY')
                                    return true;
                                var trigger = (_c = (_b = (_a = row === null || row === void 0 ? void 0 : row.trigger) === null || _a === void 0 ? void 0 : _a.toLowerCase) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : '';
                                if (trigger.includes('anomal'))
                                    return true;
                                var details = row === null || row === void 0 ? void 0 : row.details;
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
                            anomalyRows = predictions.filter(function (p) { return isAnomalyRow_1(p); });
                            predictionRows = predictions.filter(function (p) { return !isAnomalyRow_1(p); });
                            highRiskPredictions = predictionRows.filter(function (p) { return p.niveau === 'HIGH'; });
                            mediumRiskPredictions = predictionRows.filter(function (p) { return p.niveau === 'MEDIUM'; });
                            context = {
                                currentDateTime: now.toISOString(),
                                currentDateFormatted: now.toLocaleDateString('fr-FR', {
                                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                                    hour: '2-digit', minute: '2-digit',
                                }),
                                machines: {
                                    total: machines.length,
                                    active: machines.filter(function (m) { return m.isActive; }).length,
                                    inactive: machines.filter(function (m) { return !m.isActive; }).length,
                                    list: machines.map(function (m) {
                                        var _a;
                                        return ({
                                            name: m.nom,
                                            line: (_a = m.ligne) === null || _a === void 0 ? void 0 : _a.nom,
                                            active: m.isActive,
                                            description: m.description,
                                        });
                                    }),
                                },
                                productionLines: {
                                    total: lignes.length,
                                    active: lignes.filter(function (l) { return l.isActive; }).length,
                                    list: lignes.map(function (l) { return ({
                                        name: l.nom,
                                        description: l.description,
                                        machineCount: l.machines.length,
                                        active: l.isActive,
                                        machines: l.machines.map(function (m) { return m.nom; }),
                                    }); }),
                                },
                                alerts: {
                                    total: alerts_1.length,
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
                                            ? "".concat(Math.floor(avgResolutionTime / 60), "h ").concat(Math.round(avgResolutionTime % 60), "min")
                                            : "".concat(Math.round(avgResolutionTime), " minutes"),
                                    },
                                    recentAlerts: alerts_1.slice(0, 15).map(function (a) {
                                        var _a;
                                        return ({
                                            id: a.id.substring(0, 8),
                                            machine: a.machineName,
                                            line: a.ligneProduction,
                                            status: a.statut,
                                            priority: a.priority,
                                            createdAt: new Date(a.createdAt).toLocaleString('fr-FR'),
                                            technician: a.technicien
                                                ? "".concat(a.technicien.prenom, " ").concat(a.technicien.nom)
                                                : 'Non assigné',
                                            failureCode: ((_a = a.failureCode) === null || _a === void 0 ? void 0 : _a.code) || 'N/A',
                                            resolution: a.descriptionResolution,
                                            hasEscalation: a.escalades && a.escalades.length > 0,
                                        });
                                    }),
                                    criticalActive: activeAlerts.filter(function (a) { return a.priority === 'CRITIQUE'; }),
                                },
                                users: {
                                    total: users.length,
                                    active: users.filter(function (u) { return u.isActive; }).length,
                                    byRole: users.reduce(function (acc, u) {
                                        acc[u.role] = (acc[u.role] || 0) + 1;
                                        return acc;
                                    }, {}),
                                    technicians: technicianPerformance,
                                    operators: users
                                        .filter(function (u) { return u.role === 'OPERATEUR'; })
                                        .map(function (u) { return ({ name: "".concat(u.prenom, " ").concat(u.nom), line: u.ligneAffectee, active: u.isActive }); }),
                                    supervisors: users
                                        .filter(function (u) { return u.role === 'SUPERVISEUR'; })
                                        .map(function (u) { return ({ name: "".concat(u.prenom, " ").concat(u.nom), line: u.ligneAffectee }); }),
                                },
                                failureCodes: {
                                    total: failureCodes.length,
                                    list: failureCodes.map(function (fc) { return ({
                                        code: fc.code,
                                        description: fc.description,
                                        criticality: fc.niveauCriticite,
                                        alertCount: fc._count.alerts,
                                        recentAlerts: fc.alerts.slice(0, 5).map(function (a) { return ({
                                            machine: a.machineName,
                                            status: a.statut,
                                            date: new Date(a.createdAt).toLocaleDateString('fr-FR'),
                                            resolution: a.descriptionResolution,
                                        }); }),
                                    }); }),
                                    mostFrequent: failureCodes
                                        .sort(function (a, b) { return b._count.alerts - a._count.alerts; })
                                        .slice(0, 5)
                                        .map(function (fc) { return ({ code: fc.code, count: fc._count.alerts }); }),
                                },
                                sensorData: {
                                    recentReadings: sensorData.slice(0, 10).map(function (s) {
                                        var _a, _b, _c;
                                        return ({
                                            machine: (_a = s.machine) === null || _a === void 0 ? void 0 : _a.nom,
                                            line: (_c = (_b = s.machine) === null || _b === void 0 ? void 0 : _b.ligne) === null || _c === void 0 ? void 0 : _c.nom,
                                            temperature: s.temperature,
                                            vibration: s.vibration,
                                            humidity: s.humidity,
                                            pressure: s.pressure,
                                            timestamp: new Date(s.createdAt).toLocaleString('fr-FR'),
                                        });
                                    }),
                                    averages: {
                                        temperature: sensorData.length > 0
                                            ? Math.round(sensorData.reduce(function (acc, s) { return acc + (s.temperature || 0); }, 0) / sensorData.length * 10) / 10
                                            : 0,
                                        vibration: sensorData.length > 0
                                            ? Math.round(sensorData.reduce(function (acc, s) { return acc + (s.vibration || 0); }, 0) / sensorData.length * 100) / 100
                                            : 0,
                                    },
                                },
                                predictions: {
                                    total: predictionRows.length,
                                    highRisk: highRiskPredictions.length,
                                    mediumRisk: mediumRiskPredictions.length,
                                    highRiskMachines: highRiskPredictions.map(function (p) {
                                        var _a, _b, _c, _d;
                                        return ({
                                            machine: (_a = p.machine) === null || _a === void 0 ? void 0 : _a.nom,
                                            line: (_c = (_b = p.machine) === null || _b === void 0 ? void 0 : _b.ligne) === null || _c === void 0 ? void 0 : _c.nom,
                                            probability: (_d = p.confidence) !== null && _d !== void 0 ? _d : p.score,
                                            timestamp: new Date(p.createdAt).toLocaleString('fr-FR'),
                                        });
                                    }),
                                },
                                anomalies: {
                                    total: anomalyRows.length,
                                    recent: anomalyRows.slice(0, 10).map(function (p) {
                                        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w;
                                        return ({
                                            machine: (_a = p.machine) === null || _a === void 0 ? void 0 : _a.nom,
                                            line: (_c = (_b = p.machine) === null || _b === void 0 ? void 0 : _b.ligne) === null || _c === void 0 ? void 0 : _c.nom,
                                            type: (_o = (_m = (_l = (_j = (_g = (_e = (_d = p.details) === null || _d === void 0 ? void 0 : _d.anomaly_type) !== null && _e !== void 0 ? _e : (_f = p.details) === null || _f === void 0 ? void 0 : _f.anomalyType) !== null && _g !== void 0 ? _g : (_h = p.details) === null || _h === void 0 ? void 0 : _h.anomaly_label) !== null && _j !== void 0 ? _j : (_k = p.details) === null || _k === void 0 ? void 0 : _k.anomalyLabel) !== null && _l !== void 0 ? _l : p.predictedLabel) !== null && _m !== void 0 ? _m : p.trigger) !== null && _o !== void 0 ? _o : 'Unknown',
                                            severity: (_v = (_u = (_s = (_q = (_p = p.details) === null || _p === void 0 ? void 0 : _p.severity) !== null && _q !== void 0 ? _q : (_r = p.details) === null || _r === void 0 ? void 0 : _r.anomaly_severity) !== null && _s !== void 0 ? _s : (_t = p.details) === null || _t === void 0 ? void 0 : _t.anomalySeverity) !== null && _u !== void 0 ? _u : p.niveau) !== null && _v !== void 0 ? _v : 'Unknown',
                                            score: (_w = p.score) !== null && _w !== void 0 ? _w : null,
                                            timestamp: new Date(p.createdAt).toLocaleString('fr-FR'),
                                        });
                                    }),
                                },
                                escalations: {
                                    total: escalades.length,
                                    recent: escalades.slice(0, 10).map(function (e) {
                                        var _a, _b, _c;
                                        return ({
                                            level: e.niveau,
                                            machine: (_a = e.alert) === null || _a === void 0 ? void 0 : _a.machineName,
                                            line: (_b = e.alert) === null || _b === void 0 ? void 0 : _b.ligneProduction,
                                            status: (_c = e.alert) === null || _c === void 0 ? void 0 : _c.statut,
                                            notifiedAt: new Date(e.notifiedAt).toLocaleString('fr-FR'),
                                        });
                                    }),
                                },
                            };
                            groqApiKey = process.env.GROQ_API_KEY;
                            if (!groqApiKey)
                                throw new Error('GROQ_API_KEY is not configured');
                            MAX_CONTEXT_CHARS = 32000;
                            MAX_LIST_ITEMS_1 = 8;
                            MAX_RECENT_ALERTS_1 = 8;
                            MAX_FAILURE_CODES_1 = 8;
                            MAX_FAILURE_ALERTS_1 = 3;
                            MAX_SENSOR_READINGS_1 = 6;
                            MAX_PREDICTIONS_1 = 6;
                            MAX_ESCALATIONS_1 = 6;
                            MAX_CRITICAL_ALERTS_1 = 6;
                            buildCompactContext = function (ctx) { return ({
                                currentDateTime: ctx.currentDateTime,
                                currentDateFormatted: ctx.currentDateFormatted,
                                machines: __assign(__assign({}, ctx.machines), { list: ctx.machines.list.slice(0, MAX_LIST_ITEMS_1) }),
                                productionLines: __assign(__assign({}, ctx.productionLines), { list: ctx.productionLines.list.slice(0, MAX_LIST_ITEMS_1) }),
                                alerts: __assign(__assign({}, ctx.alerts), { recentAlerts: ctx.alerts.recentAlerts.slice(0, MAX_RECENT_ALERTS_1), criticalActive: ctx.alerts.criticalActive
                                        .slice(0, MAX_CRITICAL_ALERTS_1)
                                        .map(function (a) {
                                        var _a;
                                        return ({
                                            id: ((_a = a.id) === null || _a === void 0 ? void 0 : _a.substring) ? a.id.substring(0, 8) : a.id,
                                            machine: a.machineName,
                                            line: a.ligneProduction,
                                            status: a.statut,
                                            priority: a.priority,
                                            createdAt: new Date(a.createdAt).toLocaleString('fr-FR'),
                                            technician: a.technicien
                                                ? "".concat(a.technicien.prenom, " ").concat(a.technicien.nom)
                                                : 'Non assigné',
                                        });
                                    }) }),
                                users: __assign(__assign({}, ctx.users), { technicians: ctx.users.technicians.slice(0, MAX_LIST_ITEMS_1), operators: ctx.users.operators.slice(0, MAX_LIST_ITEMS_1), supervisors: ctx.users.supervisors.slice(0, MAX_LIST_ITEMS_1) }),
                                failureCodes: __assign(__assign({}, ctx.failureCodes), { list: ctx.failureCodes.list.slice(0, MAX_FAILURE_CODES_1).map(function (fc) { return (__assign(__assign({}, fc), { recentAlerts: fc.recentAlerts.slice(0, MAX_FAILURE_ALERTS_1) })); }), mostFrequent: ctx.failureCodes.mostFrequent.slice(0, MAX_LIST_ITEMS_1) }),
                                sensorData: __assign(__assign({}, ctx.sensorData), { recentReadings: ctx.sensorData.recentReadings.slice(0, MAX_SENSOR_READINGS_1) }),
                                predictions: __assign(__assign({}, ctx.predictions), { highRiskMachines: ctx.predictions.highRiskMachines.slice(0, MAX_PREDICTIONS_1) }),
                                anomalies: __assign(__assign({}, ctx.anomalies), { recent: ctx.anomalies.recent.slice(0, MAX_PREDICTIONS_1) }),
                                escalations: __assign(__assign({}, ctx.escalations), { recent: ctx.escalations.recent.slice(0, MAX_ESCALATIONS_1) }),
                            }); };
                            contextJson = JSON.stringify(context);
                            if (contextJson.length > MAX_CONTEXT_CHARS) {
                                contextJson = JSON.stringify(buildCompactContext(context));
                            }
                            systemPrompt = "You are an expert AI assistant for the Andon production monitoring system.\n\nYOUR ROLE:\nHelp operators, technicians and supervisors understand production status, analyze alerts, and make informed decisions.\n\nIMPORTANT RULES:\n1. Answer ONLY with data from the provided context - never invent data\n2. Answer in ENGLISH in a professional and structured manner\n3. DO NOT use emojis or icons in your responses\n4. Structure responses with clear titles and bullet points\n5. Highlight important numbers with asterisks **like this**\n6. If information is not available, say so clearly\n7. Be concise but complete\n\nRESPONSE FORMAT:\n- Start with a brief summary (1-2 lines)\n- Use sections with **bold titles** or UPPERCASE\n- Present data in bullet point lists\n- End with recommendations if relevant\n\nDATABASE CONTEXT:\n".concat(contextJson);
                            return [4 /*yield*/, fetch('https://api.groq.com/openai/v1/chat/completions', {
                                    method: 'POST',
                                    headers: {
                                        Authorization: "Bearer ".concat(groqApiKey),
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
                                })];
                        case 4:
                            groqResponse = _d.sent();
                            if (!!groqResponse.ok) return [3 /*break*/, 6];
                            return [4 /*yield*/, groqResponse.text()];
                        case 5:
                            error = _d.sent();
                            throw new Error("Groq API error: ".concat(error));
                        case 6: return [4 /*yield*/, groqResponse.json()];
                        case 7:
                            groqData = _d.sent();
                            answer = ((_c = (_b = groqData.choices[0]) === null || _b === void 0 ? void 0 : _b.message) === null || _c === void 0 ? void 0 : _c.content) || 'No response from AI.';
                            // ✅ ÉTAPE 3 — Sauvegarder la réponse de l'assistant en base
                            return [4 /*yield*/, this.addMessage(session.id, 'assistant', answer)];
                        case 8:
                            // ✅ ÉTAPE 3 — Sauvegarder la réponse de l'assistant en base
                            _d.sent();
                            // ✅ ÉTAPE 4 — Mettre à jour updatedAt de la session
                            return [4 /*yield*/, this.prisma.chatSession.update({
                                    where: { id: session.id },
                                    data: { updatedAt: new Date() },
                                })];
                        case 9:
                            // ✅ ÉTAPE 4 — Mettre à jour updatedAt de la session
                            _d.sent();
                            return [2 /*return*/, {
                                    question: question,
                                    answer: answer,
                                    sessionId: session.id, // ✅ Retourner le sessionId au frontend
                                    queryType: 'ai_powered',
                                    timestamp: new Date(),
                                }];
                        case 10:
                            error_1 = _d.sent();
                            console.error('Error in answerQuestion:', error_1);
                            _d.label = 11;
                        case 11:
                            _d.trys.push([11, 15, , 16]);
                            return [4 /*yield*/, this.getOrCreateSession(userId)];
                        case 12:
                            session = _d.sent();
                            return [4 /*yield*/, this.addMessage(session.id, 'user', question)];
                        case 13:
                            _d.sent();
                            return [4 /*yield*/, this.addMessage(session.id, 'assistant', "Error: ".concat(error_1.message))];
                        case 14:
                            _d.sent();
                            return [3 /*break*/, 16];
                        case 15:
                            saveError_1 = _d.sent();
                            console.error('Failed to save error message to DB:', saveError_1);
                            return [3 /*break*/, 16];
                        case 16: return [2 /*return*/, {
                                question: question,
                                answer: "Sorry, an error occurred: ".concat(error_1.message, ". Please try again."),
                                queryType: 'error',
                                timestamp: new Date(),
                            }];
                        case 17: return [2 /*return*/];
                    }
                });
            });
        };
        // ─── Historique des sessions d'un utilisateur ─────────────────────────────
        ChatService_1.prototype.getUserSessions = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.chatSession.findMany({
                            where: { userId: userId },
                            orderBy: { updatedAt: 'desc' },
                            include: {
                                _count: { select: { messages: true } },
                                messages: {
                                    take: 1,
                                    orderBy: { createdAt: 'desc' },
                                    select: { content: true, createdAt: true },
                                },
                            },
                        })];
                });
            });
        };
        // ─── Legacy endpoint ──────────────────────────────────────────────────────
        ChatService_1.prototype.getDatabaseContext = function () {
            return __awaiter(this, void 0, void 0, function () {
                var _a, machines, lignesProduction, alerts, users, failureCodes, sensorData, predictions, escalades, statsAlerts, statsUsers, statsMachines, totalAlerts, alertsActives;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, Promise.all([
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
                            ])];
                        case 1:
                            _a = _b.sent(), machines = _a[0], lignesProduction = _a[1], alerts = _a[2], users = _a[3], failureCodes = _a[4], sensorData = _a[5], predictions = _a[6], escalades = _a[7], statsAlerts = _a[8], statsUsers = _a[9], statsMachines = _a[10];
                            return [4 /*yield*/, this.prisma.alert.count()];
                        case 2:
                            totalAlerts = _b.sent();
                            return [4 /*yield*/, this.prisma.alert.count({ where: { statut: { in: ['DECLENCHEE', 'EN_COURS'] } } })];
                        case 3:
                            alertsActives = _b.sent();
                            return [2 /*return*/, {
                                    timestamp: new Date().toISOString(),
                                    machines: { total: machines.length, actives: machines.filter(function (m) { return m.isActive; }).length, data: machines },
                                    lignesProduction: { total: lignesProduction.length, actives: lignesProduction.filter(function (l) { return l.isActive; }).length, data: lignesProduction },
                                    alerts: { total: totalAlerts, actives: alertsActives, recent: alerts, byStatus: statsAlerts },
                                    users: { total: users.length, actifs: users.filter(function (u) { return u.isActive; }).length, data: users, byRole: statsUsers },
                                    failureCodes: { total: failureCodes.length, data: failureCodes },
                                    sensorData: { recent: sensorData },
                                    predictions: { recent: predictions, highRisk: predictions.filter(function (p) { return p.niveau === 'HIGH'; }).length },
                                    escalades: { recent: escalades },
                                    statistics: { machinesByLine: statsMachines },
                                }];
                    }
                });
            });
        };
        return ChatService_1;
    }());
    __setFunctionName(_classThis, "ChatService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ChatService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ChatService = _classThis;
}();
exports.ChatService = ChatService;
