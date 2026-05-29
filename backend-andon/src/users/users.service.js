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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
var common_1 = require("@nestjs/common");
var bcrypt = require("bcryptjs");
var UsersService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var UsersService = _classThis = /** @class */ (function () {
        function UsersService_1(prisma) {
            this.prisma = prisma;
        }
        // POST → Créer un nouvel utilisateur (signup)
        UsersService_1.prototype.create = function (data) {
            return __awaiter(this, void 0, void 0, function () {
                var email, password, nom, prenom, role, poste, ligneAffectee, carteRFID_UID, existing, hashedPassword, user, _, refreshToken, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            email = data.email, password = data.password, nom = data.nom, prenom = data.prenom, role = data.role, poste = data.poste, ligneAffectee = data.ligneAffectee, carteRFID_UID = data.carteRFID_UID;
                            // Validation des champs requis
                            if (!email || !password || !nom || !prenom) {
                                throw new common_1.BadRequestException('Les champs email, password, nom, prenom sont obligatoires');
                            }
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } })];
                        case 1:
                            existing = _a.sent();
                            if (existing) {
                                throw new common_1.ConflictException("L'email ".concat(email, " est d\u00E9j\u00E0 utilis\u00E9"));
                            }
                            return [4 /*yield*/, bcrypt.hash(password, 10)];
                        case 2:
                            hashedPassword = _a.sent();
                            return [4 /*yield*/, this.prisma.user.create({
                                    data: {
                                        email: email.toLowerCase().trim(),
                                        password: hashedPassword,
                                        nom: nom,
                                        prenom: prenom,
                                        role: role || 'TECHNICIEN',
                                        poste: poste || null,
                                        ligneAffectee: ligneAffectee || null,
                                        carteRFID_UID: carteRFID_UID || null,
                                        isActive: true,
                                    },
                                })];
                        case 3:
                            user = _a.sent();
                            _ = user.password, refreshToken = user.refreshToken, result = __rest(user, ["password", "refreshToken"]);
                            return [2 /*return*/, result];
                    }
                });
            });
        };
        UsersService_1.prototype.findAll = function () {
            return __awaiter(this, void 0, void 0, function () {
                var users;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findMany({ orderBy: { createdAt: 'desc' } })];
                        case 1:
                            users = _a.sent();
                            return [2 /*return*/, users.map(function (_a) {
                                    var password = _a.password, refreshToken = _a.refreshToken, u = __rest(_a, ["password", "refreshToken"]);
                                    return u;
                                })];
                    }
                });
            });
        };
        UsersService_1.prototype.findOne = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var user, password, refreshToken, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findUnique({ where: { id: id } })];
                        case 1:
                            user = _a.sent();
                            if (!user)
                                throw new common_1.NotFoundException("Utilisateur #".concat(id, " introuvable"));
                            password = user.password, refreshToken = user.refreshToken, result = __rest(user, ["password", "refreshToken"]);
                            return [2 /*return*/, result];
                    }
                });
            });
        };
        // ✅ CORRIGÉ — Ne jamais écraser password/refreshToken via cet endpoint
        UsersService_1.prototype.update = function (id, data) {
            return __awaiter(this, void 0, void 0, function () {
                var password, refreshToken, _id, createdAt, safeData, existing, user, _, __, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            _a.sent();
                            password = data.password, refreshToken = data.refreshToken, _id = data.id, createdAt = data.createdAt, safeData = __rest(data, ["password", "refreshToken", "id", "createdAt"]);
                            // ⛔ Refuser toute tentative de modifier le password ici
                            if (password !== undefined) {
                                throw new common_1.BadRequestException("Utilisez l'endpoint /auth/change-password pour modifier le mot de passe");
                            }
                            if (!safeData.email) return [3 /*break*/, 3];
                            safeData.email = safeData.email.toLowerCase().trim();
                            return [4 /*yield*/, this.prisma.user.findUnique({
                                    where: { email: safeData.email },
                                })];
                        case 2:
                            existing = _a.sent();
                            if (existing && existing.id !== id) {
                                throw new common_1.ConflictException("L'email ".concat(safeData.email, " est d\u00E9j\u00E0 utilis\u00E9"));
                            }
                            _a.label = 3;
                        case 3: return [4 /*yield*/, this.prisma.user.update({
                                where: { id: id },
                                data: safeData, // ✅ uniquement les champs sûrs (nom, prenom, email, role, poste...)
                            })];
                        case 4:
                            user = _a.sent();
                            _ = user.password, __ = user.refreshToken, result = __rest(user, ["password", "refreshToken"]);
                            return [2 /*return*/, result];
                    }
                });
            });
        };
        UsersService_1.prototype.remove = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            _a.sent();
                            return [4 /*yield*/, this.prisma.user.delete({ where: { id: id } })];
                        case 2:
                            _a.sent();
                            return [2 /*return*/, { message: 'Utilisateur supprimé avec succès' }];
                    }
                });
            });
        };
        UsersService_1.prototype.toggleActive = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var user, updated, password, refreshToken, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.findOne(id)];
                        case 1:
                            user = _a.sent();
                            return [4 /*yield*/, this.prisma.user.update({
                                    where: { id: id },
                                    data: { isActive: !user.isActive },
                                })];
                        case 2:
                            updated = _a.sent();
                            password = updated.password, refreshToken = updated.refreshToken, result = __rest(updated, ["password", "refreshToken"]);
                            return [2 /*return*/, result];
                    }
                });
            });
        };
        UsersService_1.prototype.findByRFID = function (uid) {
            return __awaiter(this, void 0, void 0, function () {
                var user;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findFirst({
                                where: { carteRFID_UID: uid },
                                select: {
                                    id: true,
                                    nom: true,
                                    prenom: true,
                                    role: true,
                                    carteRFID_UID: true,
                                    isActive: true,
                                },
                            })];
                        case 1:
                            user = _a.sent();
                            if (!user) {
                                throw new common_1.NotFoundException("Aucun utilisateur avec la carte RFID : ".concat(uid));
                            }
                            return [2 /*return*/, user];
                    }
                });
            });
        };
        return UsersService_1;
    }());
    __setFunctionName(_classThis, "UsersService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UsersService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UsersService = _classThis;
}();
exports.UsersService = UsersService;
