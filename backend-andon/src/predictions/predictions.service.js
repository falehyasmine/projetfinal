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
exports.PredictionsService = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var DAY_LABELS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
var PredictionsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var PredictionsService = _classThis = /** @class */ (function () {
        function PredictionsService_1(prisma) {
            this.prisma = prisma;
        }
        PredictionsService_1.prototype.getIntelligentControlSummary = function (machineKey) {
            return __awaiter(this, void 0, void 0, function () {
                var machine, recentRows, latestPrediction, latestAnomaly, weeklyFailures;
                var _this = this;
                var _a, _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0: return [4 /*yield*/, this.findMachine(machineKey)];
                        case 1:
                            machine = _c.sent();
                            if (!machine) {
                                return [2 /*return*/, {
                                        machine: null,
                                        latestPrediction: null,
                                        latestAnomaly: null,
                                        weeklyFailures: {
                                            data: [],
                                            total: 0,
                                            peakDay: null,
                                        },
                                        updatedAt: new Date().toISOString(),
                                    }];
                            }
                            return [4 /*yield*/, this.prisma.prediction.findMany({
                                    where: { machineId: machine.id },
                                    orderBy: { createdAt: 'desc' },
                                    take: 20,
                                })];
                        case 2:
                            recentRows = _c.sent();
                            latestPrediction = (_a = recentRows.find(function (row) { return !_this.isAnomalyRow(row); })) !== null && _a !== void 0 ? _a : null;
                            latestAnomaly = (_b = recentRows.find(function (row) { return _this.isAnomalyRow(row); })) !== null && _b !== void 0 ? _b : null;
                            return [4 /*yield*/, this.getWeeklyFailures(machine.id)];
                        case 3:
                            weeklyFailures = _c.sent();
                            return [2 /*return*/, {
                                    machine: machine,
                                    latestPrediction: latestPrediction,
                                    latestAnomaly: latestAnomaly,
                                    weeklyFailures: weeklyFailures,
                                    updatedAt: new Date().toISOString(),
                                }];
                    }
                });
            });
        };
        PredictionsService_1.prototype.findMachine = function (machineKey) {
            return __awaiter(this, void 0, void 0, function () {
                var normalized;
                return __generator(this, function (_a) {
                    if (!machineKey) {
                        return [2 /*return*/, this.prisma.machine.findFirst({
                                where: { isActive: true },
                                include: { ligne: true },
                                orderBy: { createdAt: 'asc' },
                            })];
                    }
                    normalized = machineKey.replace(/_/g, ' ').trim();
                    return [2 /*return*/, this.prisma.machine.findFirst({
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
                        })];
                });
            });
        };
        PredictionsService_1.prototype.getWeeklyFailures = function (machineId) {
            return __awaiter(this, void 0, void 0, function () {
                var now, start, rows, entries, byKey, i, date, key, entry, _i, rows_1, row, key, entry, data, total, peak;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            now = new Date();
                            start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                            start.setDate(start.getDate() - 6);
                            return [4 /*yield*/, this.prisma.prediction.findMany({
                                    where: {
                                        machineId: machineId,
                                        createdAt: { gte: start },
                                    },
                                    select: {
                                        createdAt: true,
                                        predictedClass: true,
                                        typePredit: true,
                                        trigger: true,
                                    },
                                })];
                        case 1:
                            rows = _b.sent();
                            entries = [];
                            byKey = new Map();
                            for (i = 0; i < 7; i += 1) {
                                date = new Date(start);
                                date.setDate(start.getDate() + i);
                                key = this.buildDateKey(date);
                                entry = { day: DAY_LABELS[date.getDay()], count: 0, key: key };
                                entries.push(entry);
                                byKey.set(key, entry);
                            }
                            for (_i = 0, rows_1 = rows; _i < rows_1.length; _i++) {
                                row = rows_1[_i];
                                if (!this.isFailure(row))
                                    continue;
                                key = this.buildDateKey(new Date(row.createdAt));
                                entry = byKey.get(key);
                                if (entry)
                                    entry.count += 1;
                            }
                            data = entries.map(function (_a) {
                                var day = _a.day, count = _a.count;
                                return ({ day: day, count: count });
                            });
                            total = data.reduce(function (sum, item) { return sum + item.count; }, 0);
                            peak = data.reduce(function (max, item) { return (item.count > max.count ? item : max); }, (_a = data[0]) !== null && _a !== void 0 ? _a : { day: '—', count: 0 });
                            return [2 /*return*/, {
                                    data: data,
                                    total: total,
                                    peakDay: data.length ? peak.day : null,
                                }];
                    }
                });
            });
        };
        PredictionsService_1.prototype.isFailure = function (row) {
            var _a, _b;
            var trigger = (_b = (_a = row.trigger) === null || _a === void 0 ? void 0 : _a.toLowerCase()) !== null && _b !== void 0 ? _b : '';
            if (trigger.includes('anomal'))
                return true;
            if (row.predictedClass != null) {
                return row.predictedClass !== 0;
            }
            if (!row.typePredit)
                return false;
            return row.typePredit !== 'Normal';
        };
        PredictionsService_1.prototype.isAnomalyRow = function (row) {
            var _a, _b;
            if (row.typePredit === 'ANOMALY')
                return true;
            var trigger = (_b = (_a = row.trigger) === null || _a === void 0 ? void 0 : _a.toLowerCase()) !== null && _b !== void 0 ? _b : '';
            if (trigger.includes('anomal'))
                return true;
            if (!row.details || typeof row.details !== 'object')
                return false;
            var details = row.details;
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
        PredictionsService_1.prototype.buildDateKey = function (date) {
            var year = date.getFullYear();
            var month = String(date.getMonth() + 1).padStart(2, '0');
            var day = String(date.getDate()).padStart(2, '0');
            return "".concat(year, "-").concat(month, "-").concat(day);
        };
        return PredictionsService_1;
    }());
    __setFunctionName(_classThis, "PredictionsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        PredictionsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return PredictionsService = _classThis;
}();
exports.PredictionsService = PredictionsService;
