"use strict";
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
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertsController = void 0;
var common_1 = require("@nestjs/common");
var jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
var roles_guard_1 = require("../common/guards/roles.guard");
var roles_decorator_1 = require("../common/decorators/roles.decorator");
var client_1 = require("@prisma/client");
var AlertsController = function () {
    var _classDecorators = [(0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard), (0, common_1.Controller)('alerts')];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _create_decorators;
    var _findAll_decorators;
    var _getKpis_decorators;
    var _generateSnapshots_decorators;
    var _findOne_decorators;
    var _acquitter_decorators;
    var _demarrer_decorators;
    var _resoudre_decorators;
    var _annuler_decorators;
    var _createEscalade_decorators;
    var _getEscalades_decorators;
    var AlertsController = _classThis = /** @class */ (function () {
        function AlertsController_1(alertsService) {
            this.alertsService = (__runInitializers(this, _instanceExtraInitializers), alertsService);
        }
        // POST /api/v1/alerts → Opérateur/Technicien déclenche une alerte
        AlertsController_1.prototype.create = function (dto) {
            return this.alertsService.create(dto);
        };
        // GET /api/v1/alerts → Lister toutes les alertes
        AlertsController_1.prototype.findAll = function (statut) {
            return this.alertsService.findAll(statut);
        };
        // GET /api/v1/alerts/kpis → KPIs globaux
        AlertsController_1.prototype.getKpis = function (machineName) {
            return this.alertsService.getKpis(machineName);
        };
        // POST /api/v1/alerts/kpis/generate-snapshots → Génération manuelle des snapshots
        AlertsController_1.prototype.generateSnapshots = function () {
            return this.alertsService.generateKpiSnapshots();
        };
        // GET /api/v1/alerts/:id → Détail d'une alerte
        AlertsController_1.prototype.findOne = function (id) {
            return this.alertsService.findOne(id);
        };
        // PATCH /api/v1/alerts/:id/acquitter → Technicien badge
        AlertsController_1.prototype.acquitter = function (id, userId) {
            return this.alertsService.acquitter(id, userId);
        };
        // PATCH /api/v1/alerts/:id/demarrer → Début intervention
        AlertsController_1.prototype.demarrer = function (id) {
            return this.alertsService.demarrerIntervention(id);
        };
        // PATCH /api/v1/alerts/:id/resoudre → Résolution
        AlertsController_1.prototype.resoudre = function (id, descriptionResolution, failureType) {
            return this.alertsService.resoudre(id, descriptionResolution, failureType);
        };
        // PATCH /api/v1/alerts/:id/annuler → Annuler
        AlertsController_1.prototype.annuler = function (id) {
            return this.alertsService.annuler(id);
        };
        // POST /api/v1/alerts/:id/escalade → Enregistrer une escalade
        AlertsController_1.prototype.createEscalade = function (id, niveau, message) {
            return this.alertsService.createEscalade(id, niveau, message);
        };
        // GET /api/v1/alerts/:id/escalades → Lister les escalades d'une alerte
        AlertsController_1.prototype.getEscalades = function (id) {
            return this.alertsService.getEscalades(id);
        };
        return AlertsController_1;
    }());
    __setFunctionName(_classThis, "AlertsController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _create_decorators = [(0, common_1.Post)(), (0, roles_decorator_1.Roles)(client_1.Role.OPERATEUR, client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN)];
        _findAll_decorators = [(0, common_1.Get)(), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN)];
        _getKpis_decorators = [(0, common_1.Get)('kpis'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR)];
        _generateSnapshots_decorators = [(0, common_1.Post)('kpis/generate-snapshots'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN)];
        _findOne_decorators = [(0, common_1.Get)(':id'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN)];
        _acquitter_decorators = [(0, common_1.Patch)(':id/acquitter'), (0, roles_decorator_1.Roles)(client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN)];
        _demarrer_decorators = [(0, common_1.Patch)(':id/demarrer'), (0, roles_decorator_1.Roles)(client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN)];
        _resoudre_decorators = [(0, common_1.Patch)(':id/resoudre'), (0, roles_decorator_1.Roles)(client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN)];
        _annuler_decorators = [(0, common_1.Patch)(':id/annuler'), (0, roles_decorator_1.Roles)(client_1.Role.OPERATEUR, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR)];
        _createEscalade_decorators = [(0, common_1.Post)(':id/escalade'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN)];
        _getEscalades_decorators = [(0, common_1.Get)(':id/escalades'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN)];
        __esDecorate(_classThis, null, _create_decorators, { kind: "method", name: "create", static: false, private: false, access: { has: function (obj) { return "create" in obj; }, get: function (obj) { return obj.create; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _findAll_decorators, { kind: "method", name: "findAll", static: false, private: false, access: { has: function (obj) { return "findAll" in obj; }, get: function (obj) { return obj.findAll; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getKpis_decorators, { kind: "method", name: "getKpis", static: false, private: false, access: { has: function (obj) { return "getKpis" in obj; }, get: function (obj) { return obj.getKpis; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _generateSnapshots_decorators, { kind: "method", name: "generateSnapshots", static: false, private: false, access: { has: function (obj) { return "generateSnapshots" in obj; }, get: function (obj) { return obj.generateSnapshots; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _findOne_decorators, { kind: "method", name: "findOne", static: false, private: false, access: { has: function (obj) { return "findOne" in obj; }, get: function (obj) { return obj.findOne; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _acquitter_decorators, { kind: "method", name: "acquitter", static: false, private: false, access: { has: function (obj) { return "acquitter" in obj; }, get: function (obj) { return obj.acquitter; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _demarrer_decorators, { kind: "method", name: "demarrer", static: false, private: false, access: { has: function (obj) { return "demarrer" in obj; }, get: function (obj) { return obj.demarrer; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _resoudre_decorators, { kind: "method", name: "resoudre", static: false, private: false, access: { has: function (obj) { return "resoudre" in obj; }, get: function (obj) { return obj.resoudre; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _annuler_decorators, { kind: "method", name: "annuler", static: false, private: false, access: { has: function (obj) { return "annuler" in obj; }, get: function (obj) { return obj.annuler; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _createEscalade_decorators, { kind: "method", name: "createEscalade", static: false, private: false, access: { has: function (obj) { return "createEscalade" in obj; }, get: function (obj) { return obj.createEscalade; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getEscalades_decorators, { kind: "method", name: "getEscalades", static: false, private: false, access: { has: function (obj) { return "getEscalades" in obj; }, get: function (obj) { return obj.getEscalades; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AlertsController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AlertsController = _classThis;
}();
exports.AlertsController = AlertsController;
