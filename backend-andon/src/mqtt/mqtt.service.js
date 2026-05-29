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
exports.MqttService = void 0;
var common_1 = require("@nestjs/common");
var mqtt = require("mqtt");
var client_1 = require("@prisma/client");
var kpi_1 = require("../kpi");
var MqttService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var MqttService = _classThis = /** @class */ (function () {
        function MqttService_1(prisma, gateway) {
            this.prisma = prisma;
            this.gateway = gateway;
        }
        MqttService_1.prototype.onModuleInit = function () {
            var _this = this;
            this.client = mqtt.connect('mqtt://192.168.99.74:1883', {
                clientId: 'NestJS_Backend',
                keepalive: 60,
                reconnectPeriod: 3000,
            });
            this.client.on('connect', function () {
                console.log('[MQTT] Broker connecté');
                _this.client.subscribe('andon/+/sensors');
                _this.client.subscribe('andon/+/alert');
                _this.client.subscribe('andon/+/status');
                _this.client.subscribe('machine/prediction');
                _this.client.subscribe('machine/anomaly');
                console.log('[MQTT] Abonné à andon/+/sensors');
                console.log('[MQTT] Abonné à andon/+/alert');
                console.log('[MQTT] Abonné à andon/+/status');
                console.log('[MQTT] Abonné à machine/prediction');
                console.log('[MQTT] Abonné à machine/anomaly');
            });
            this.client.on('message', function (topic, message) { return __awaiter(_this, void 0, void 0, function () {
                var payload, machineId, nomNormalise, machine, deviceId, machine, predictedClassRaw, predictedClass, safeClass, confidenceRaw, confidence, predictedLabel, deviceId, machine, anomalyType, severity, anomalyScoreRaw, anomalyScore, machineRaw, nomNormalise, machine, machineName, priority, alert_1, alerte, nomComplet, parts, prenom, nom, technicien, updated, alerte, updated, kpis, alerte, elapsedMinutes, niveau, existingEscalade, e_1, errorMessage;
                var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19;
                return __generator(this, function (_20) {
                    switch (_20.label) {
                        case 0:
                            _20.trys.push([0, 32, , 33]);
                            payload = JSON.parse(message.toString());
                            console.log("[MQTT] \u2193 ".concat(topic, ":"), payload);
                            if (!topic.includes('/sensors')) return [3 /*break*/, 3];
                            machineId = (_a = payload.machineId) !== null && _a !== void 0 ? _a : topic.split('/')[1];
                            nomNormalise = machineId.replace(/_/g, ' ').trim();
                            return [4 /*yield*/, this.prisma.machine.findFirst({
                                    where: {
                                        OR: [
                                            { id: machineId },
                                            { nom: machineId },
                                            { nom: nomNormalise },
                                            { nom: { equals: nomNormalise, mode: 'insensitive' } },
                                        ],
                                    },
                                })];
                        case 1:
                            machine = _20.sent();
                            if (!machine) {
                                console.error("[MQTT] Machine non trouv\u00E9e : \"".concat(machineId, "\". ") +
                                    "V\u00E9rifiez le nom dans la BDD (ex: \"Machine 1\").");
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, this.prisma.sensorData.create({
                                    data: {
                                        machineId: machine.id,
                                        airTempK: (_b = payload.airTempK) !== null && _b !== void 0 ? _b : null,
                                        machineTempK: (_c = payload.machineTempK) !== null && _c !== void 0 ? _c : null,
                                        motorRPM: (_d = payload.motorRPM) !== null && _d !== void 0 ? _d : null,
                                        toolWear: (_e = payload.toolWear) !== null && _e !== void 0 ? _e : null,
                                        torqueNm: (_f = payload.torqueNm) !== null && _f !== void 0 ? _f : null,
                                    },
                                })];
                        case 2:
                            _20.sent();
                            console.log("[MQTT] \u2705 Capteurs sauvegard\u00E9s pour : ".concat(machine.nom));
                            _20.label = 3;
                        case 3:
                            if (!topic.includes('machine/prediction')) return [3 /*break*/, 6];
                            deviceId = (_k = (_j = (_h = (_g = payload.device_id) !== null && _g !== void 0 ? _g : payload.deviceId) !== null && _h !== void 0 ? _h : payload.machineId) !== null && _j !== void 0 ? _j : payload.machine) !== null && _k !== void 0 ? _k : 'unknown';
                            return [4 /*yield*/, this.findMachineByDeviceId(deviceId)];
                        case 4:
                            machine = _20.sent();
                            if (!machine) {
                                console.warn("[MQTT] Machine non trouv\u00E9e pour prediction: \"".concat(deviceId, "\""));
                                return [2 /*return*/];
                            }
                            predictedClassRaw = (_l = payload.predicted_class) !== null && _l !== void 0 ? _l : payload.predictedClass;
                            predictedClass = Number.isFinite(predictedClassRaw)
                                ? Number(predictedClassRaw)
                                : parseInt(String(predictedClassRaw !== null && predictedClassRaw !== void 0 ? predictedClassRaw : '0'), 10);
                            safeClass = Number.isFinite(predictedClass) ? predictedClass : 0;
                            confidenceRaw = payload.confidence;
                            confidence = Number.isFinite(confidenceRaw)
                                ? Number(confidenceRaw)
                                : confidenceRaw != null
                                    ? parseFloat(String(confidenceRaw))
                                    : null;
                            predictedLabel = (_o = (_m = payload.predicted_label) !== null && _m !== void 0 ? _m : payload.predictedLabel) !== null && _o !== void 0 ? _o : this.toFailureLabel(safeClass);
                            return [4 /*yield*/, this.prisma.prediction.create({
                                    data: {
                                        machineId: machine.id,
                                        score: confidence !== null && confidence !== void 0 ? confidence : 0,
                                        typePredit: this.toFailureCode(safeClass),
                                        niveau: this.toRiskLevel(safeClass, confidence),
                                        predictedClass: Number.isFinite(safeClass) ? safeClass : undefined,
                                        predictedLabel: predictedLabel !== null && predictedLabel !== void 0 ? predictedLabel : undefined,
                                        confidence: Number.isFinite(confidence) ? confidence : undefined,
                                        estimatedFailureAt: (_q = (_p = payload.estimated_failure_at) !== null && _p !== void 0 ? _p : payload.estimatedFailureAt) !== null && _q !== void 0 ? _q : undefined,
                                        trigger: (_r = payload.trigger) !== null && _r !== void 0 ? _r : undefined,
                                        actionRequired: (_t = (_s = payload.action_required) !== null && _s !== void 0 ? _s : payload.actionRequired) !== null && _t !== void 0 ? _t : undefined,
                                        probabilities: (_u = payload.probabilities) !== null && _u !== void 0 ? _u : undefined, // ✅ null → undefined
                                        modeFlags: (_w = (_v = payload.mode_flags) !== null && _v !== void 0 ? _v : payload.modeFlags) !== null && _w !== void 0 ? _w : undefined, // ✅ null → undefined
                                        details: payload !== null && payload !== void 0 ? payload : undefined,
                                    },
                                })];
                        case 5:
                            _20.sent();
                            console.log("[MQTT] \u2705 Prediction sauvegardee pour : ".concat(machine.nom));
                            _20.label = 6;
                        case 6:
                            if (!topic.includes('machine/anomaly')) return [3 /*break*/, 9];
                            deviceId = (_0 = (_z = (_y = (_x = payload.device_id) !== null && _x !== void 0 ? _x : payload.deviceId) !== null && _y !== void 0 ? _y : payload.machineId) !== null && _z !== void 0 ? _z : payload.machine) !== null && _0 !== void 0 ? _0 : 'unknown';
                            return [4 /*yield*/, this.findMachineByDeviceId(deviceId)];
                        case 7:
                            machine = _20.sent();
                            if (!machine) {
                                console.warn("[MQTT] Machine non trouv\u00E9e pour anomalie: \"".concat(deviceId, "\""));
                                return [2 /*return*/];
                            }
                            anomalyType = (_4 = (_3 = (_2 = (_1 = payload.anomaly_type) !== null && _1 !== void 0 ? _1 : payload.anomalyType) !== null && _2 !== void 0 ? _2 : payload.anomaly_label) !== null && _3 !== void 0 ? _3 : payload.anomalyLabel) !== null && _4 !== void 0 ? _4 : 'Anomalie detectee';
                            severity = (_6 = (_5 = payload.severity) !== null && _5 !== void 0 ? _5 : payload.anomaly_severity) !== null && _6 !== void 0 ? _6 : payload.anomalySeverity;
                            anomalyScoreRaw = (_7 = payload.anomaly_score) !== null && _7 !== void 0 ? _7 : payload.anomalyScore;
                            anomalyScore = Number.isFinite(anomalyScoreRaw)
                                ? Number(anomalyScoreRaw)
                                : anomalyScoreRaw != null
                                    ? parseFloat(String(anomalyScoreRaw))
                                    : null;
                            return [4 /*yield*/, this.prisma.prediction.create({
                                    data: {
                                        machineId: machine.id,
                                        score: anomalyScore !== null && anomalyScore !== void 0 ? anomalyScore : 0,
                                        typePredit: 'ANOMALY',
                                        niveau: this.toAnomalyLevel(severity),
                                        predictedClass: 0,
                                        predictedLabel: anomalyType !== null && anomalyType !== void 0 ? anomalyType : undefined,
                                        confidence: undefined, // ✅ null → undefined
                                        estimatedFailureAt: undefined, // ✅ null → undefined
                                        trigger: (_9 = (_8 = payload.trigger) !== null && _8 !== void 0 ? _8 : anomalyType) !== null && _9 !== void 0 ? _9 : 'Anomalie detectee',
                                        actionRequired: (_11 = (_10 = payload.action_required) !== null && _10 !== void 0 ? _10 : payload.actionRequired) !== null && _11 !== void 0 ? _11 : undefined, // ✅
                                        probabilities: undefined, // ✅ null → undefined
                                        modeFlags: undefined, // ✅ null → undefined
                                        details: payload !== null && payload !== void 0 ? payload : undefined,
                                    },
                                })];
                        case 8:
                            _20.sent();
                            console.log("[MQTT] \u2705 Anomalie sauvegardee pour : ".concat(machine.nom));
                            _20.label = 9;
                        case 9:
                            if (!topic.includes('/alert')) return [3 /*break*/, 31];
                            machineRaw = (_12 = payload.machine) !== null && _12 !== void 0 ? _12 : topic.split('/')[1];
                            nomNormalise = machineRaw.replace(/_/g, ' ').trim();
                            return [4 /*yield*/, this.prisma.machine.findFirst({
                                    where: {
                                        OR: [
                                            { nom: machineRaw },
                                            { nom: nomNormalise },
                                            { nom: { equals: nomNormalise, mode: 'insensitive' } },
                                        ],
                                    },
                                })];
                        case 10:
                            machine = _20.sent();
                            machineName = (_13 = machine === null || machine === void 0 ? void 0 : machine.nom) !== null && _13 !== void 0 ? _13 : nomNormalise;
                            if (!(payload.statut === 'ACTIVE')) return [3 /*break*/, 12];
                            priority = payload.type === 'CRITIQUE'
                                ? client_1.AlertPriority.CRITIQUE
                                : client_1.AlertPriority.ASSISTANCE;
                            return [4 /*yield*/, this.prisma.alert.create({
                                    data: {
                                        machineName: machineName,
                                        ligneProduction: (_14 = payload.ligne) !== null && _14 !== void 0 ? _14 : 'Ligne 1',
                                        failureCodeId: (_15 = payload.failureCodeId) !== null && _15 !== void 0 ? _15 : null,
                                        priority: priority,
                                        statut: client_1.AlertStatus.DECLENCHEE,
                                    },
                                })];
                        case 11:
                            alert_1 = _20.sent();
                            this.gateway.emitNouvelleAlerte(alert_1);
                            console.log("[MQTT] \uD83D\uDD34 Nouvelle alerte cr\u00E9\u00E9e : ".concat(machineName));
                            return [3 /*break*/, 31];
                        case 12:
                            if (!(payload.statut === 'INTERVENTION')) return [3 /*break*/, 18];
                            return [4 /*yield*/, this.prisma.alert.findFirst({
                                    where: {
                                        machineName: machineName,
                                        statut: { in: [client_1.AlertStatus.DECLENCHEE, client_1.AlertStatus.ACQUITTEE] },
                                    },
                                    orderBy: { createdAt: 'desc' },
                                })];
                        case 13:
                            alerte = _20.sent();
                            if (!alerte) return [3 /*break*/, 16];
                            nomComplet = ((_16 = payload.technicien) !== null && _16 !== void 0 ? _16 : '')
                                .replace('Superviseur ', '')
                                .replace('Technicien ', '')
                                .trim();
                            parts = nomComplet.split(' ');
                            prenom = (_17 = parts[0]) !== null && _17 !== void 0 ? _17 : '';
                            nom = (_18 = parts[1]) !== null && _18 !== void 0 ? _18 : '';
                            return [4 /*yield*/, this.prisma.user.findFirst({
                                    where: {
                                        AND: [
                                            { prenom: { contains: prenom, mode: 'insensitive' } },
                                            { nom: { contains: nom, mode: 'insensitive' } },
                                        ],
                                    },
                                })];
                        case 14:
                            technicien = _20.sent();
                            console.log("[MQTT] Recherche technicien : prenom=\"".concat(prenom, "\" nom=\"").concat(nom, "\""));
                            console.log("[MQTT] Technicien trouv\u00E9 : ".concat(technicien === null || technicien === void 0 ? void 0 : technicien.prenom, " ").concat(technicien === null || technicien === void 0 ? void 0 : technicien.nom));
                            return [4 /*yield*/, this.prisma.alert.update({
                                    where: { id: alerte.id },
                                    data: {
                                        statut: client_1.AlertStatus.EN_COURS,
                                        acknowledgedAt: new Date(),
                                        startedAt: new Date(),
                                        technicienId: (_19 = technicien === null || technicien === void 0 ? void 0 : technicien.id) !== null && _19 !== void 0 ? _19 : null,
                                    },
                                })];
                        case 15:
                            updated = _20.sent();
                            this.gateway.emitStatutChange(updated);
                            console.log("[MQTT] \uD83D\uDD27 Intervention d\u00E9marr\u00E9e : ".concat(machineName));
                            return [3 /*break*/, 17];
                        case 16:
                            console.warn("[MQTT] Aucune alerte active trouv\u00E9e pour : ".concat(machineName));
                            _20.label = 17;
                        case 17: return [3 /*break*/, 31];
                        case 18:
                            if (!(payload.statut === 'RESOLUE')) return [3 /*break*/, 25];
                            return [4 /*yield*/, this.prisma.alert.findFirst({
                                    where: {
                                        machineName: machineName,
                                        statut: client_1.AlertStatus.EN_COURS,
                                    },
                                    orderBy: { createdAt: 'desc' },
                                })];
                        case 19:
                            alerte = _20.sent();
                            if (!alerte) return [3 /*break*/, 23];
                            return [4 /*yield*/, this.prisma.alert.update({
                                    where: { id: alerte.id },
                                    data: {
                                        statut: client_1.AlertStatus.RESOLUE,
                                        resolvedAt: new Date(),
                                    },
                                })];
                        case 20:
                            updated = _20.sent();
                            this.gateway.emitStatutChange(updated);
                            return [4 /*yield*/, this.calculerKpis(machineName)];
                        case 21:
                            kpis = _20.sent();
                            this.gateway.emitKpisUpdate(kpis);
                            return [4 /*yield*/, this.saveKpiSnapshot(machineName)];
                        case 22:
                            _20.sent();
                            console.log("[MQTT] \u2705 Alerte r\u00E9solue : ".concat(machineName));
                            return [3 /*break*/, 24];
                        case 23:
                            console.warn("[MQTT] Aucune alerte EN_COURS trouv\u00E9e pour : ".concat(machineName));
                            _20.label = 24;
                        case 24: return [3 /*break*/, 31];
                        case 25:
                            if (!(payload.statut === 'ESCALADE')) return [3 /*break*/, 31];
                            console.log("[MQTT] \u26A0\uFE0F ESCALADE d\u00E9tect\u00E9e : ".concat(machineName));
                            return [4 /*yield*/, this.prisma.alert.findFirst({
                                    where: {
                                        machineName: machineName,
                                        statut: { in: [client_1.AlertStatus.DECLENCHEE, client_1.AlertStatus.ACQUITTEE, client_1.AlertStatus.EN_COURS] },
                                    },
                                    orderBy: { createdAt: 'desc' },
                                })];
                        case 26:
                            alerte = _20.sent();
                            if (!alerte) return [3 /*break*/, 30];
                            elapsedMinutes = (Date.now() - new Date(alerte.createdAt).getTime()) / 60000;
                            niveau = client_1.EscaladeNiveau.TECHNICIEN;
                            if (elapsedMinutes >= 15) {
                                niveau = client_1.EscaladeNiveau.ADMIN;
                            }
                            else if (elapsedMinutes >= 5) {
                                niveau = client_1.EscaladeNiveau.SUPERVISEUR;
                            }
                            return [4 /*yield*/, this.prisma.escalade.findFirst({
                                    where: { alertId: alerte.id, niveau: niveau },
                                })];
                        case 27:
                            existingEscalade = _20.sent();
                            if (!!existingEscalade) return [3 /*break*/, 29];
                            return [4 /*yield*/, this.prisma.escalade.create({
                                    data: {
                                        alertId: alerte.id,
                                        niveau: niveau,
                                        message: "Escalade automatique vers ".concat(niveau, " apr\u00E8s ").concat(Math.round(elapsedMinutes), " minutes"),
                                    },
                                })];
                        case 28:
                            _20.sent();
                            console.log("[MQTT] \uD83D\uDCDD Escalade enregistr\u00E9e : ".concat(niveau, " pour alerte ").concat(alerte.id));
                            _20.label = 29;
                        case 29:
                            this.gateway.emitStatutChange(__assign(__assign({}, alerte), { escalade: true, escaladeNiveau: niveau }));
                            return [3 /*break*/, 31];
                        case 30:
                            console.warn("[MQTT] Aucune alerte active trouv\u00E9e pour escalade : ".concat(machineName));
                            _20.label = 31;
                        case 31:
                            // ─── Status machine ───────────────────────────────────
                            if (topic.includes('/status')) {
                                console.log("[MQTT] Machine ".concat(payload.machine, " : ").concat(payload.status));
                            }
                            return [3 /*break*/, 33];
                        case 32:
                            e_1 = _20.sent();
                            errorMessage = e_1 instanceof Error ? e_1.message : String(e_1);
                            console.error('[MQTT] Erreur parsing:', errorMessage);
                            return [3 /*break*/, 33];
                        case 33: return [2 /*return*/];
                    }
                });
            }); });
            this.client.on('error', function (err) {
                console.error('[MQTT] Erreur:', err.message);
            });
            this.client.on('reconnect', function () {
                console.log('[MQTT] Reconnexion...');
            });
        };
        MqttService_1.prototype.buildMachineNameVariants = function (rawId) {
            var variants = new Set();
            var cleaned = rawId.replace(/^esp32[_-]?/i, '').trim();
            var add = function (value) {
                if (!value)
                    return;
                var trimmed = value.trim();
                if (trimmed)
                    variants.add(trimmed);
            };
            for (var _i = 0, _a = [rawId, cleaned]; _i < _a.length; _i++) {
                var base = _a[_i];
                add(base);
                add(base.replace(/_/g, ' '));
                add(base.replace(/ /g, '_'));
                add(base.replace(/_0(\d)/g, ' $1'));
                add(base.replace(/ 0(\d)/g, ' $1'));
            }
            return Array.from(variants);
        };
        MqttService_1.prototype.findMachineByDeviceId = function (rawId) {
            return __awaiter(this, void 0, void 0, function () {
                var variants;
                return __generator(this, function (_a) {
                    if (!rawId)
                        return [2 /*return*/, null];
                    variants = this.buildMachineNameVariants(rawId);
                    return [2 /*return*/, this.prisma.machine.findFirst({
                            where: {
                                OR: __spreadArray(__spreadArray([
                                    { id: rawId }
                                ], variants.map(function (name) { return ({ nom: name }); }), true), variants.map(function (name) { return ({
                                    nom: { equals: name, mode: client_1.Prisma.QueryMode.insensitive },
                                }); }), true),
                            },
                        })];
                });
            });
        };
        MqttService_1.prototype.toFailureCode = function (predictedClass) {
            var _a;
            var map = ['Normal', 'TWF', 'HDF', 'PWF', 'OSF', 'RNF'];
            return (_a = map[predictedClass]) !== null && _a !== void 0 ? _a : 'Unknown';
        };
        MqttService_1.prototype.toFailureLabel = function (predictedClass) {
            var _a;
            var map = [
                'Normal',
                'TWF - Tool Wear Failure (Usure outil)',
                'HDF - Heat Dissipation Failure (Surchauffe)',
                'PWF - Power Failure (Panne puissance)',
                'OSF - Overstrain Failure (Surcharge mecanique)',
                'RNF - Random Failure (Defaut aleatoire)',
            ];
            return (_a = map[predictedClass]) !== null && _a !== void 0 ? _a : 'Unknown';
        };
        MqttService_1.prototype.toRiskLevel = function (predictedClass, confidence) {
            if (predictedClass === 0)
                return 'LOW';
            if (confidence == null || Number.isNaN(confidence))
                return 'MEDIUM';
            if (confidence >= 0.8)
                return 'HIGH';
            if (confidence >= 0.6)
                return 'MEDIUM';
            return 'LOW';
        };
        MqttService_1.prototype.toAnomalyLevel = function (severity) {
            if (!severity)
                return 'MEDIUM';
            var normalized = severity.toString().toUpperCase();
            if (normalized.includes('CRITIQUE'))
                return 'HIGH';
            if (normalized.includes('HAUTE'))
                return 'HIGH';
            if (normalized.includes('MOYENNE'))
                return 'MEDIUM';
            if (normalized.includes('MODEREE'))
                return 'MEDIUM';
            return 'LOW';
        };
        MqttService_1.prototype.calculerKpis = function (machineName) {
            return __awaiter(this, void 0, void 0, function () {
                var alertes, mttaList, mtta, mttrList, mttr, dates, mtbfList, i, mtbf, totalTime, downTime, availability;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.alert.findMany({
                                where: { machineName: machineName, statut: client_1.AlertStatus.RESOLUE },
                            })];
                        case 1:
                            alertes = _a.sent();
                            mttaList = alertes
                                .filter(function (a) { return a.acknowledgedAt; })
                                .map(function (a) { return (a.acknowledgedAt.getTime() - a.createdAt.getTime()) / 1000 / 60; });
                            mtta = mttaList.length > 0
                                ? mttaList.reduce(function (a, b) { return a + b; }, 0) / mttaList.length
                                : 0;
                            mttrList = alertes
                                .filter(function (a) { return a.startedAt && a.resolvedAt; })
                                .map(function (a) { return (a.resolvedAt.getTime() - a.startedAt.getTime()) / 1000 / 60; });
                            mttr = mttrList.length > 0
                                ? mttrList.reduce(function (a, b) { return a + b; }, 0) / mttrList.length
                                : 0;
                            dates = alertes.map(function (a) { return a.createdAt.getTime(); }).sort();
                            mtbfList = [];
                            for (i = 1; i < dates.length; i++) {
                                mtbfList.push((dates[i] - dates[i - 1]) / 1000 / 60);
                            }
                            mtbf = mtbfList.length > 0
                                ? mtbfList.reduce(function (a, b) { return a + b; }, 0) / mtbfList.length
                                : 0;
                            totalTime = 24 * 60;
                            downTime = mttrList.reduce(function (a, b) { return a + b; }, 0);
                            availability = ((totalTime - downTime) / totalTime) * 100;
                            return [2 /*return*/, {
                                    machineName: machineName,
                                    mtta: "".concat(mtta.toFixed(2), " min"),
                                    mttr: "".concat(mttr.toFixed(2), " min"),
                                    mtbf: "".concat(mtbf.toFixed(2), " min"),
                                    availability: "".concat(availability.toFixed(2), " %"),
                                    totalAlertes: alertes.length,
                                }];
                    }
                });
            });
        };
        MqttService_1.prototype.saveKpiSnapshot = function (machineName) {
            return __awaiter(this, void 0, void 0, function () {
                var nameVariants, machine, periods, _i, periods_1, period, now, periodEnd, periodStart, alerts, kpis, error_1, errorMessage;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 7, , 8]);
                            nameVariants = [
                                machineName,
                                machineName.replace(/_/g, ' '),
                                machineName.replace(/ /g, '_'),
                                machineName.replace(/_0(\d)/g, ' $1'),
                                machineName.replace(/ 0(\d)/g, ' $1'),
                            ];
                            return [4 /*yield*/, this.prisma.machine.findFirst({
                                    where: { nom: { in: nameVariants } },
                                })];
                        case 1:
                            machine = _a.sent();
                            if (!machine) {
                                console.warn("[MQTT] Machine non trouv\u00E9e pour KPI snapshot: ".concat(machineName, " (variants: ").concat(nameVariants.join(', '), ")"));
                                return [2 /*return*/];
                            }
                            periods = [
                                'day', 'week', 'month', 'quarter',
                            ];
                            _i = 0, periods_1 = periods;
                            _a.label = 2;
                        case 2:
                            if (!(_i < periods_1.length)) return [3 /*break*/, 6];
                            period = periods_1[_i];
                            now = new Date();
                            periodEnd = new Date(now);
                            periodEnd.setHours(23, 59, 59, 999);
                            periodStart = new Date(now);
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
                            return [4 /*yield*/, this.prisma.alert.findMany({
                                    where: {
                                        machineName: { in: nameVariants },
                                        createdAt: { gte: periodStart, lte: periodEnd },
                                    },
                                })];
                        case 3:
                            alerts = _a.sent();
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
                            _a.sent();
                            console.log("[MQTT] \u2705 KPI Snapshot [".concat(period, "] sauvegard\u00E9 pour ").concat(machine.nom));
                            _a.label = 5;
                        case 5:
                            _i++;
                            return [3 /*break*/, 2];
                        case 6: return [3 /*break*/, 8];
                        case 7:
                            error_1 = _a.sent();
                            errorMessage = error_1 instanceof Error ? error_1.message : String(error_1);
                            console.error("[MQTT] Erreur sauvegarde KPI snapshot:", errorMessage);
                            return [3 /*break*/, 8];
                        case 8: return [2 /*return*/];
                    }
                });
            });
        };
        MqttService_1.prototype.onModuleDestroy = function () {
            this.client.end();
        };
        return MqttService_1;
    }());
    __setFunctionName(_classThis, "MqttService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        MqttService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return MqttService = _classThis;
}();
exports.MqttService = MqttService;
