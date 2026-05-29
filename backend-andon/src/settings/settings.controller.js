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
exports.SettingsController = void 0;
var common_1 = require("@nestjs/common");
var roles_decorator_1 = require("../common/decorators/roles.decorator");
var client_1 = require("@prisma/client");
var jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
var roles_guard_1 = require("../common/guards/roles.guard");
var SettingsController = function () {
    var _classDecorators = [(0, common_1.Controller)('settings'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard)];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _getEscalationDelays_decorators;
    var _updateEscalationDelays_decorators;
    var SettingsController = _classThis = /** @class */ (function () {
        function SettingsController_1(settingsService) {
            this.settingsService = (__runInitializers(this, _instanceExtraInitializers), settingsService);
        }
        SettingsController_1.prototype.getEscalationDelays = function () {
            return this.settingsService.getEscalationDelays();
        };
        SettingsController_1.prototype.updateEscalationDelays = function (updateEscalationDelayDto) {
            return this.settingsService.updateEscalationDelays(updateEscalationDelayDto);
        };
        return SettingsController_1;
    }());
    __setFunctionName(_classThis, "SettingsController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _getEscalationDelays_decorators = [(0, common_1.Get)('escalation-delays'), (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN)];
        _updateEscalationDelays_decorators = [(0, common_1.Patch)('escalation-delays'), (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN)];
        __esDecorate(_classThis, null, _getEscalationDelays_decorators, { kind: "method", name: "getEscalationDelays", static: false, private: false, access: { has: function (obj) { return "getEscalationDelays" in obj; }, get: function (obj) { return obj.getEscalationDelays; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _updateEscalationDelays_decorators, { kind: "method", name: "updateEscalationDelays", static: false, private: false, access: { has: function (obj) { return "updateEscalationDelays" in obj; }, get: function (obj) { return obj.updateEscalationDelays; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        SettingsController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return SettingsController = _classThis;
}();
exports.SettingsController = SettingsController;
