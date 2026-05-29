"use strict";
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
exports.SensorsService = void 0;
var common_1 = require("@nestjs/common");
var SensorsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var SensorsService = _classThis = /** @class */ (function () {
        function SensorsService_1(prisma) {
            this.prisma = prisma;
        }
        SensorsService_1.prototype.toCelsius = function (value) {
            if (value == null)
                return null;
            return parseFloat((value - 273.15).toFixed(1));
        };
        SensorsService_1.prototype.estimateCurrent = function (torque, rpm) {
            if (torque == null || rpm == null || rpm <= 0)
                return null;
            return parseFloat(((torque * ((rpm * 2 * Math.PI) / 60)) / (220 * 0.85)).toFixed(2));
        };
        // ====== Créer une entrée ======
        SensorsService_1.prototype.create = function (dto) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.sensorData.create({
                            data: {
                                machineId: dto.machineId,
                                airTempK: dto.airTempK,
                                machineTempK: dto.machineTempK,
                                motorRPM: dto.motorRPM,
                                toolWear: dto.toolWear,
                            },
                        })];
                });
            });
        };
        // ====== Récupérer toutes les données ======
        SensorsService_1.prototype.findAll = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.sensorData.findMany({
                            orderBy: { createdAt: 'desc' },
                            take: 100, // 100 dernières entrées
                            include: {
                                machine: {
                                    select: {
                                        nom: true,
                                        ligne: {
                                            select: { nom: true }
                                        }
                                    }
                                }
                            }
                        })];
                });
            });
        };
        // ====== Dernière valeur ======
        SensorsService_1.prototype.findLatest = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.sensorData.findFirst({
                            orderBy: { createdAt: 'desc' },
                        })];
                });
            });
        };
        // ====== Dernières valeurs pour monitoring (4 graphes) ======
        SensorsService_1.prototype.findLatestMonitoringValues = function () {
            return __awaiter(this, void 0, void 0, function () {
                var latest;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.sensorData.findFirst({
                                orderBy: { createdAt: 'desc' },
                                select: {
                                    airTempK: true,
                                    machineTempK: true,
                                    motorRPM: true,
                                    torqueNm: true,
                                    createdAt: true,
                                },
                            })];
                        case 1:
                            latest = _a.sent();
                            if (!latest) {
                                return [2 /*return*/, {
                                        temperature: null,
                                        ambientTemperature: null,
                                        current: null,
                                        vibration: null,
                                        createdAt: null,
                                    }];
                            }
                            return [2 /*return*/, {
                                    temperature: this.toCelsius(latest.machineTempK),
                                    ambientTemperature: this.toCelsius(latest.airTempK),
                                    current: this.estimateCurrent(latest.torqueNm, latest.motorRPM),
                                    vibration: latest.motorRPM != null ? parseFloat(latest.motorRPM.toFixed(0)) : null,
                                    createdAt: latest.createdAt,
                                }];
                    }
                });
            });
        };
        // ====== Données par machine ======
        SensorsService_1.prototype.findByMachine = function (machineId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.sensorData.findMany({
                            where: { machineId: machineId },
                            orderBy: { createdAt: 'desc' },
                            take: 50,
                        })];
                });
            });
        };
        // ====== Statistiques Dashboard ======
        SensorsService_1.prototype.getDashboardStats = function () {
            return __awaiter(this, void 0, void 0, function () {
                var allSensors, avgAirTempK, avgMachineTempK, avgMotorRPM, avgToolWear, avgTorqueNm;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.sensorData.findMany({
                                orderBy: { createdAt: 'desc' },
                                take: 100,
                                include: { machine: true },
                            })];
                        case 1:
                            allSensors = _a.sent();
                            // Calculer les moyennes
                            if (allSensors.length === 0) {
                                return [2 /*return*/, {
                                        avgAirTempK: 0,
                                        avgMachineTempK: 0,
                                        avgMotorRPM: 0,
                                        avgToolWear: 0,
                                        avgTorqueNm: 0,
                                        latestReadings: [],
                                    }];
                            }
                            avgAirTempK = allSensors.reduce(function (sum, s) { return sum + (s.airTempK || 0); }, 0) / allSensors.length;
                            avgMachineTempK = allSensors.reduce(function (sum, s) { return sum + (s.machineTempK || 0); }, 0) / allSensors.length;
                            avgMotorRPM = allSensors.reduce(function (sum, s) { return sum + (s.motorRPM || 0); }, 0) / allSensors.length;
                            avgToolWear = allSensors.reduce(function (sum, s) { return sum + (s.toolWear || 0); }, 0) / allSensors.length;
                            avgTorqueNm = allSensors.reduce(function (sum, s) { return sum + (s.torqueNm || 0); }, 0) / allSensors.length;
                            return [2 /*return*/, {
                                    avgAirTempK: parseFloat(avgAirTempK.toFixed(2)),
                                    avgMachineTempK: parseFloat(avgMachineTempK.toFixed(2)),
                                    avgMotorRPM: parseFloat(avgMotorRPM.toFixed(2)),
                                    avgToolWear: parseFloat(avgToolWear.toFixed(2)),
                                    avgTorqueNm: parseFloat(avgTorqueNm.toFixed(2)),
                                    latestReadings: allSensors.slice(0, 5).map(function (s) {
                                        var _a;
                                        return ({
                                            machineId: s.machineId,
                                            machineName: ((_a = s.machine) === null || _a === void 0 ? void 0 : _a.nom) || 'Unknown',
                                            airTempK: s.airTempK,
                                            machineTempK: s.machineTempK,
                                            motorRPM: s.motorRPM,
                                            toolWear: s.toolWear,
                                            torqueNm: s.torqueNm,
                                            createdAt: s.createdAt,
                                        });
                                    }),
                                }];
                    }
                });
            });
        };
        return SensorsService_1;
    }());
    __setFunctionName(_classThis, "SensorsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        SensorsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return SensorsService = _classThis;
}();
exports.SensorsService = SensorsService;
