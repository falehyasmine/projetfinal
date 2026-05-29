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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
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
exports.AlertsService = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var schedule_1 = require("@nestjs/schedule");
var kpi_1 = require("../kpi");
var AlertsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _handleDailyKpiSnapshot_decorators;
    var AlertsService = _classThis = /** @class */ (function () {
        function AlertsService_1(prisma, gateway) {
            this.prisma = (__runInitializers(this, _instanceExtraInitializers), prisma);
            this.gateway = gateway;
        }
        AlertsService_1.prototype.handleDailyKpiSnapshot = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            console.log(' Cron KPI Snapshot démarré...');
                            return [4 /*yield*/, this.generateKpiSnapshots()];
                        case 1:
                            _a.sent();
                            console.log(' Cron KPI Snapshot terminé');
                            return [2 /*return*/];
                    }
                });
            });
        };
        AlertsService_1.prototype.create = function (dto) {
            return __awaiter(this, void 0, void 0, function () {
                var alert;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.alert.create({
                                data: __assign(__assign({}, dto), { statut: client_1.AlertStatus.DECLENCHEE }),
                                include: {
                                    technicien: { select: { nom: true, prenom: true, email: true } },
                                },
                            })];
                        case 1:
                            alert = _a.sent();
                            this.gateway.emitNouvelleAlerte(alert);
                            return [2 /*return*/, alert];
                    }
                });
            });
        };
        AlertsService_1.prototype.findAll = function (statut) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.alert.findMany({
                            where: statut ? { statut: statut } : {},
                            orderBy: [
                                { priority: 'desc' },
                                { createdAt: 'desc' },
                            ],
                            include: {
                                technicien: { select: { nom: true, prenom: true } },
                            },
                        })];
                });
            });
        };
        AlertsService_1.prototype.findOne = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var alert;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.alert.findUnique({
                                where: { id: id },
                                include: {
                                    technicien: { select: { nom: true, prenom: true, email: true } },
                                    escalades: true,
                                },
                            })];
                        case 1:
                            alert = _a.sent();
                            if (!alert)
                                throw new common_1.NotFoundException("Alerte #".concat(id, " introuvable"));
                            return [2 /*return*/, alert];
                    }
                });
            });
        };
        AlertsService_1.prototype.acquitter = function (id, technicienId) {
            return __awaiter(this, void 0, void 0, function () {
                var existing, acknowledgedAt, alert;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            existing = _a.sent();
                            acknowledgedAt = existing.acknowledgedAt || new Date();
                            return [4 /*yield*/, this.prisma.alert.update({
                                    where: { id: id },
                                    data: {
                                        statut: client_1.AlertStatus.ACQUITTEE,
                                        technicienId: technicienId,
                                        acknowledgedAt: acknowledgedAt,
                                    },
                                })];
                        case 2:
                            alert = _a.sent();
                            this.gateway.emitStatutChange(alert);
                            return [2 /*return*/, alert];
                    }
                });
            });
        };
        AlertsService_1.prototype.demarrerIntervention = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var existing, startedAt, alert;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            existing = _a.sent();
                            startedAt = existing.startedAt || new Date();
                            return [4 /*yield*/, this.prisma.alert.update({
                                    where: { id: id },
                                    data: {
                                        statut: client_1.AlertStatus.EN_COURS,
                                        startedAt: startedAt,
                                    },
                                })];
                        case 2:
                            alert = _a.sent();
                            this.gateway.emitStatutChange(alert);
                            return [2 /*return*/, alert];
                    }
                });
            });
        };
        AlertsService_1.prototype.resoudre = function (id, descriptionResolution, failureCodeId) {
            return __awaiter(this, void 0, void 0, function () {
                var existing, resolvedAt, alert, kpis;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            existing = _a.sent();
                            resolvedAt = existing.resolvedAt || new Date();
                            return [4 /*yield*/, this.prisma.alert.update({
                                    where: { id: id },
                                    data: {
                                        statut: client_1.AlertStatus.RESOLUE,
                                        resolvedAt: resolvedAt,
                                        descriptionResolution: descriptionResolution,
                                        failureCodeId: failureCodeId,
                                    },
                                    include: {
                                        failureCode: true,
                                    },
                                })];
                        case 2:
                            alert = _a.sent();
                            this.gateway.emitStatutChange(alert);
                            return [4 /*yield*/, this.getKpis()];
                        case 3:
                            kpis = _a.sent();
                            this.gateway.emitKpisUpdate(kpis);
                            // Sauvegarder le KPI snapshot après résolution
                            return [4 /*yield*/, this.saveAllKpiSnapshots(alert.machineName)];
                        case 4:
                            // Sauvegarder le KPI snapshot après résolution
                            _a.sent();
                            return [2 /*return*/, alert];
                    }
                });
            });
        };
        AlertsService_1.prototype.annuler = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var existing, resolvedAt, alert;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            existing = _a.sent();
                            resolvedAt = existing.resolvedAt || new Date();
                            return [4 /*yield*/, this.prisma.alert.update({
                                    where: { id: id },
                                    data: {
                                        statut: client_1.AlertStatus.ANNULEE,
                                        resolvedAt: resolvedAt,
                                    },
                                })];
                        case 2:
                            alert = _a.sent();
                            this.gateway.emitStatutChange(alert);
                            return [2 /*return*/, alert];
                    }
                });
            });
        };
        AlertsService_1.prototype.getKpis = function (machineName) {
            return __awaiter(this, void 0, void 0, function () {
                var where, alertes, mttaList, mtta, mttrList, mttr, dates, mtbfList, i, mtbf, now, oldest, totalTime, downTime, availability;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            where = machineName ? { machineName: machineName } : {};
                            return [4 /*yield*/, this.prisma.alert.findMany({
                                    where: __assign(__assign({}, where), { statut: client_1.AlertStatus.RESOLUE }),
                                })];
                        case 1:
                            alertes = _a.sent();
                            mttaList = alertes
                                .filter(function (a) { return a.acknowledgedAt; })
                                .map(function (a) { return (a.acknowledgedAt.getTime() - a.createdAt.getTime()) / 1000 / 60; });
                            mtta = mttaList.length > 0
                                ? mttaList.reduce(function (a, b) { return a + b; }, 0) / mttaList.length : 0;
                            mttrList = alertes
                                .filter(function (a) { return a.resolvedAt; })
                                .map(function (a) { return (a.resolvedAt.getTime() - a.createdAt.getTime()) / 1000 / 60; });
                            mttr = mttrList.length > 0
                                ? mttrList.reduce(function (a, b) { return a + b; }, 0) / mttrList.length : 0;
                            dates = alertes.map(function (a) { return a.createdAt.getTime(); }).sort();
                            mtbfList = [];
                            for (i = 1; i < dates.length; i++) {
                                mtbfList.push((dates[i] - dates[i - 1]) / 1000 / 60);
                            }
                            mtbf = mtbfList.length > 0
                                ? mtbfList.reduce(function (a, b) { return a + b; }, 0) / mtbfList.length : 0;
                            now = Date.now();
                            oldest = dates.length > 0 ? dates[0] : now;
                            totalTime = (now - oldest) / 1000 / 60 || 24 * 60;
                            downTime = mttrList.reduce(function (a, b) { return a + b; }, 0);
                            availability = ((totalTime - downTime) / totalTime) * 100;
                            return [2 /*return*/, {
                                    totalAlertes: alertes.length,
                                    mtta: Math.round(mtta * 10) / 10,
                                    mttr: Math.round(mttr * 10) / 10,
                                    mtbf: Math.round(mtbf * 10) / 10,
                                    availability: Math.round(Math.min(availability, 100) * 10) / 10,
                                }];
                    }
                });
            });
        };
        // ─── KPIs par Machine avec Mode Reporting/Maintenance ───────
        AlertsService_1.prototype.getMachineKpisReporting = function (machineId, period) {
            return __awaiter(this, void 0, void 0, function () {
                var machine, _a, periodStart, periodEnd, snapshot, alerts, kpis;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, this.prisma.machine.findUnique({
                                where: { id: machineId },
                            })];
                        case 1:
                            machine = _b.sent();
                            if (!machine)
                                throw new common_1.NotFoundException("Machine #".concat(machineId, " introuvable"));
                            _a = this.getPeriodDates(period), periodStart = _a.periodStart, periodEnd = _a.periodEnd;
                            if (!(period === 'month' || period === 'quarter')) return [3 /*break*/, 3];
                            return [4 /*yield*/, this.prisma.kpiSnapshot.findFirst({
                                    where: {
                                        machineId: machineId,
                                        period: period,
                                        periodStart: { gte: periodStart },
                                    },
                                    orderBy: { createdAt: 'desc' },
                                })];
                        case 2:
                            snapshot = _b.sent();
                            if (snapshot) {
                                return [2 /*return*/, {
                                        mtta: snapshot.mtta,
                                        mttr: snapshot.mttr,
                                        mtbf: snapshot.mtbf,
                                        availability: snapshot.availability,
                                        alertCount: snapshot.alertCount,
                                        periodStart: snapshot.periodStart,
                                        periodEnd: snapshot.periodEnd,
                                    }];
                            }
                            _b.label = 3;
                        case 3: return [4 /*yield*/, this.prisma.alert.findMany({
                                where: {
                                    machineName: machine.nom,
                                    createdAt: {
                                        gte: periodStart,
                                        lte: periodEnd,
                                    },
                                },
                            })];
                        case 4:
                            alerts = _b.sent();
                            kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
                            return [2 /*return*/, __assign(__assign({}, kpis), { periodStart: periodStart, periodEnd: periodEnd })];
                    }
                });
            });
        };
        AlertsService_1.prototype.getMachineKpisMaintenance = function (machineId) {
            return __awaiter(this, void 0, void 0, function () {
                var machine, alerts, hasOpenIncident, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.machine.findUnique({
                                where: { id: machineId },
                            })];
                        case 1:
                            machine = _a.sent();
                            if (!machine)
                                throw new common_1.NotFoundException("Machine #".concat(machineId, " introuvable"));
                            return [4 /*yield*/, this.prisma.alert.findMany({
                                    where: { machineName: machine.nom },
                                    orderBy: { createdAt: 'desc' },
                                })];
                        case 2:
                            alerts = _a.sent();
                            hasOpenIncident = alerts.some(function (a) { return a.statut === client_1.AlertStatus.DECLENCHEE || a.statut === client_1.AlertStatus.EN_COURS; });
                            result = (0, kpi_1.calculateMaintenanceKpis)(alerts);
                            // Si incident ouvert, mttr et availability sont null
                            if (hasOpenIncident) {
                                return [2 /*return*/, __assign(__assign({}, result), { mttr: null, availability: null })];
                            }
                            return [2 /*return*/, result];
                    }
                });
            });
        };
        // ─── Génération des Snapshots KPI ───────────────────────────
        AlertsService_1.prototype.generateKpiSnapshots = function () {
            return __awaiter(this, void 0, void 0, function () {
                var machines, periods, _i, machines_1, machine, _a, periods_1, period;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, this.prisma.machine.findMany({
                                where: { isActive: true },
                            })];
                        case 1:
                            machines = _b.sent();
                            periods = [
                                'day',
                                'week',
                                'month',
                                'quarter',
                            ];
                            _i = 0, machines_1 = machines;
                            _b.label = 2;
                        case 2:
                            if (!(_i < machines_1.length)) return [3 /*break*/, 7];
                            machine = machines_1[_i];
                            _a = 0, periods_1 = periods;
                            _b.label = 3;
                        case 3:
                            if (!(_a < periods_1.length)) return [3 /*break*/, 6];
                            period = periods_1[_a];
                            return [4 /*yield*/, this.generateSnapshotForMachine(machine.id, machine.nom, period)];
                        case 4:
                            _b.sent();
                            _b.label = 5;
                        case 5:
                            _a++;
                            return [3 /*break*/, 3];
                        case 6:
                            _i++;
                            return [3 /*break*/, 2];
                        case 7: return [2 /*return*/, { message: 'Snapshots generated successfully' }];
                    }
                });
            });
        };
        AlertsService_1.prototype.generateSnapshotForMachine = function (machineId, machineName, period) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, periodStart, periodEnd, alerts, kpis;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _a = this.getPeriodDatesForSnapshot(period), periodStart = _a.periodStart, periodEnd = _a.periodEnd;
                            return [4 /*yield*/, this.prisma.alert.findMany({
                                    where: {
                                        machineName: machineName,
                                        createdAt: {
                                            gte: periodStart,
                                            lte: periodEnd,
                                        },
                                    },
                                })];
                        case 1:
                            alerts = _b.sent();
                            kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
                            return [4 /*yield*/, this.prisma.kpiSnapshot.upsert({
                                    where: {
                                        machineId_period_periodStart: {
                                            machineId: machineId,
                                            period: period,
                                            periodStart: periodStart,
                                        },
                                    },
                                    create: {
                                        machineId: machineId,
                                        period: period,
                                        periodStart: periodStart,
                                        periodEnd: periodEnd,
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
                                })];
                        case 2:
                            _b.sent();
                            return [2 /*return*/];
                    }
                });
            });
        };
        AlertsService_1.prototype.getPeriodDates = function (period) {
            var now = new Date();
            var periodEnd = new Date(now);
            var periodStart = new Date(now);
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
            return { periodStart: periodStart, periodEnd: periodEnd };
        };
        AlertsService_1.prototype.getPeriodDatesForSnapshot = function (period) {
            var now = new Date();
            var periodEnd = new Date(now);
            periodEnd.setHours(23, 59, 59, 999);
            var periodStart = new Date(now);
            switch (period) {
                case 'day':
                    // Aujourd'hui
                    periodStart.setHours(0, 0, 0, 0);
                    break;
                case 'week':
                    // 7 derniers jours
                    periodStart.setDate(periodStart.getDate() - 7);
                    periodStart.setHours(0, 0, 0, 0);
                    break;
                case 'month':
                    // 30 derniers jours
                    periodStart.setDate(periodStart.getDate() - 30);
                    periodStart.setHours(0, 0, 0, 0);
                    break;
                case 'quarter':
                    // 90 derniers jours
                    periodStart.setDate(periodStart.getDate() - 90);
                    periodStart.setHours(0, 0, 0, 0);
                    break;
            }
            return { periodStart: periodStart, periodEnd: periodEnd };
        };
        // ─── Enregistrer une escalade ───────────────────────────────
        AlertsService_1.prototype.createEscalade = function (alertId, niveau, message) {
            return __awaiter(this, void 0, void 0, function () {
                var alert, existingEscalade, escalade;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(alertId)];
                        case 1:
                            alert = _a.sent();
                            return [4 /*yield*/, this.prisma.escalade.findFirst({
                                    where: {
                                        alertId: alertId,
                                        niveau: niveau,
                                    },
                                })];
                        case 2:
                            existingEscalade = _a.sent();
                            if (existingEscalade) {
                                return [2 /*return*/, existingEscalade]; // Déjà enregistrée
                            }
                            return [4 /*yield*/, this.prisma.escalade.create({
                                    data: {
                                        alertId: alertId,
                                        niveau: niveau,
                                        message: message || "Escalade vers ".concat(niveau),
                                    },
                                })];
                        case 3:
                            escalade = _a.sent();
                            // Émettre l'événement d'escalade
                            this.gateway.emitStatutChange(__assign(__assign({}, alert), { escalade: true, escaladeNiveau: niveau }));
                            return [2 /*return*/, escalade];
                    }
                });
            });
        };
        // ─── Récupérer les escalades d'une alerte ───────────────────
        AlertsService_1.prototype.getEscalades = function (alertId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.escalade.findMany({
                            where: { alertId: alertId },
                            orderBy: { notifiedAt: 'asc' },
                        })];
                });
            });
        };
        // ─── Sauvegarder KPI snapshot après résolution ───────────────
        AlertsService_1.prototype.saveKpiSnapshotAfterResolution = function (machineName) {
            return __awaiter(this, void 0, void 0, function () {
                var machine, now, periodStart, periodEnd, alerts, kpis, snapshot, error_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 4, , 5]);
                            return [4 /*yield*/, this.prisma.machine.findFirst({
                                    where: {
                                        OR: [
                                            { nom: machineName },
                                            { nom: { equals: machineName, mode: 'insensitive' } },
                                        ],
                                    },
                                })];
                        case 1:
                            machine = _a.sent();
                            if (!machine) {
                                console.warn("Machine non trouv\u00E9e pour KPI snapshot: ".concat(machineName));
                                return [2 /*return*/, null];
                            }
                            now = new Date();
                            periodStart = new Date(now);
                            periodStart.setHours(0, 0, 0, 0);
                            periodEnd = new Date(now);
                            periodEnd.setHours(23, 59, 59, 999);
                            return [4 /*yield*/, this.prisma.alert.findMany({
                                    where: {
                                        machineName: machineName,
                                        createdAt: {
                                            gte: periodStart,
                                            lte: periodEnd,
                                        },
                                    },
                                })];
                        case 2:
                            alerts = _a.sent();
                            kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
                            return [4 /*yield*/, this.prisma.kpiSnapshot.upsert({
                                    where: {
                                        machineId_period_periodStart: {
                                            machineId: machine.id,
                                            period: 'day',
                                            periodStart: periodStart,
                                        },
                                    },
                                    create: {
                                        machineId: machine.id,
                                        period: 'day',
                                        periodStart: periodStart,
                                        periodEnd: periodEnd,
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
                                })];
                        case 3:
                            snapshot = _a.sent();
                            console.log(" KPI Snapshot sauvegard\u00E9 pour ".concat(machineName));
                            return [2 /*return*/, snapshot];
                        case 4:
                            error_1 = _a.sent();
                            console.error("Erreur sauvegarde KPI snapshot:");
                            return [2 /*return*/, null];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        };
        // ─── Sauvegarder KPI snapshots pour toutes les périodes ──────
        AlertsService_1.prototype.saveAllKpiSnapshots = function (machineName) {
            return __awaiter(this, void 0, void 0, function () {
                var nameVariants, machine, periods, _i, periods_2, period, _a, periodStart, periodEnd, alerts, kpis;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            nameVariants = [
                                machineName,
                                machineName.replace(/_/g, ' '), // Machine_01 → Machine 01
                                machineName.replace(/ /g, '_'), // Machine 01 → Machine_01
                                machineName.replace(/_0(\d)/g, ' $1'), // Machine_01 → Machine 1
                                machineName.replace(/ 0(\d)/g, ' $1'), // Machine 01 → Machine 1
                            ];
                            return [4 /*yield*/, this.prisma.machine.findFirst({
                                    where: { nom: { in: nameVariants } },
                                })];
                        case 1:
                            machine = _b.sent();
                            if (!machine) {
                                console.warn("Machine non trouv\u00E9e: ".concat(machineName, " (variants essay\u00E9s: ").concat(nameVariants.join(', '), ")"));
                                return [2 /*return*/];
                            }
                            console.log("\u2705 Machine trouv\u00E9e: ".concat(machine.nom));
                            periods = [
                                'day', 'week', 'month', 'quarter',
                            ];
                            _i = 0, periods_2 = periods;
                            _b.label = 2;
                        case 2:
                            if (!(_i < periods_2.length)) return [3 /*break*/, 6];
                            period = periods_2[_i];
                            _a = this.getPeriodDatesForSnapshot(period), periodStart = _a.periodStart, periodEnd = _a.periodEnd;
                            return [4 /*yield*/, this.prisma.alert.findMany({
                                    where: {
                                        machineName: { in: nameVariants },
                                        createdAt: { gte: periodStart, lte: periodEnd },
                                    },
                                })];
                        case 3:
                            alerts = _b.sent();
                            kpis = (0, kpi_1.calculateAllKpis)(alerts, periodStart, periodEnd);
                            return [4 /*yield*/, this.prisma.kpiSnapshot.upsert({
                                    where: {
                                        machineId_period_periodStart: {
                                            machineId: machine.id,
                                            period: period,
                                            periodStart: periodStart,
                                        },
                                    },
                                    create: {
                                        machineId: machine.id,
                                        period: period,
                                        periodStart: periodStart,
                                        periodEnd: periodEnd,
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
                                })];
                        case 4:
                            _b.sent();
                            console.log("KPI Snapshot [".concat(period, "] sauvegard\u00E9 pour ").concat(machine.nom));
                            _b.label = 5;
                        case 5:
                            _i++;
                            return [3 /*break*/, 2];
                        case 6: return [2 /*return*/];
                    }
                });
            });
        };
        return AlertsService_1;
    }());
    __setFunctionName(_classThis, "AlertsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _handleDailyKpiSnapshot_decorators = [(0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_MIDNIGHT)];
        __esDecorate(_classThis, null, _handleDailyKpiSnapshot_decorators, { kind: "method", name: "handleDailyKpiSnapshot", static: false, private: false, access: { has: function (obj) { return "handleDailyKpiSnapshot" in obj; }, get: function (obj) { return obj.handleDailyKpiSnapshot; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AlertsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AlertsService = _classThis;
}();
exports.AlertsService = AlertsService;
