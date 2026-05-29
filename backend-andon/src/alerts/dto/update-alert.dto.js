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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAlertDto = void 0;
var class_validator_1 = require("class-validator");
var client_1 = require("@prisma/client");
var UpdateAlertDto = function () {
    var _a;
    var _statut_decorators;
    var _statut_initializers = [];
    var _statut_extraInitializers = [];
    var _priority_decorators;
    var _priority_initializers = [];
    var _priority_extraInitializers = [];
    var _technicienId_decorators;
    var _technicienId_initializers = [];
    var _technicienId_extraInitializers = [];
    var _failureType_decorators;
    var _failureType_initializers = [];
    var _failureType_extraInitializers = [];
    var _descriptionResolution_decorators;
    var _descriptionResolution_initializers = [];
    var _descriptionResolution_extraInitializers = [];
    return _a = /** @class */ (function () {
            function UpdateAlertDto() {
                this.statut = __runInitializers(this, _statut_initializers, void 0);
                this.priority = (__runInitializers(this, _statut_extraInitializers), __runInitializers(this, _priority_initializers, void 0));
                this.technicienId = (__runInitializers(this, _priority_extraInitializers), __runInitializers(this, _technicienId_initializers, void 0));
                this.failureType = (__runInitializers(this, _technicienId_extraInitializers), __runInitializers(this, _failureType_initializers, void 0));
                this.descriptionResolution = (__runInitializers(this, _failureType_extraInitializers), __runInitializers(this, _descriptionResolution_initializers, void 0));
                __runInitializers(this, _descriptionResolution_extraInitializers);
            }
            return UpdateAlertDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _statut_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsEnum)(client_1.AlertStatus)];
            _priority_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsEnum)(client_1.AlertPriority)];
            _technicienId_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _failureType_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _descriptionResolution_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            __esDecorate(null, null, _statut_decorators, { kind: "field", name: "statut", static: false, private: false, access: { has: function (obj) { return "statut" in obj; }, get: function (obj) { return obj.statut; }, set: function (obj, value) { obj.statut = value; } }, metadata: _metadata }, _statut_initializers, _statut_extraInitializers);
            __esDecorate(null, null, _priority_decorators, { kind: "field", name: "priority", static: false, private: false, access: { has: function (obj) { return "priority" in obj; }, get: function (obj) { return obj.priority; }, set: function (obj, value) { obj.priority = value; } }, metadata: _metadata }, _priority_initializers, _priority_extraInitializers);
            __esDecorate(null, null, _technicienId_decorators, { kind: "field", name: "technicienId", static: false, private: false, access: { has: function (obj) { return "technicienId" in obj; }, get: function (obj) { return obj.technicienId; }, set: function (obj, value) { obj.technicienId = value; } }, metadata: _metadata }, _technicienId_initializers, _technicienId_extraInitializers);
            __esDecorate(null, null, _failureType_decorators, { kind: "field", name: "failureType", static: false, private: false, access: { has: function (obj) { return "failureType" in obj; }, get: function (obj) { return obj.failureType; }, set: function (obj, value) { obj.failureType = value; } }, metadata: _metadata }, _failureType_initializers, _failureType_extraInitializers);
            __esDecorate(null, null, _descriptionResolution_decorators, { kind: "field", name: "descriptionResolution", static: false, private: false, access: { has: function (obj) { return "descriptionResolution" in obj; }, get: function (obj) { return obj.descriptionResolution; }, set: function (obj, value) { obj.descriptionResolution = value; } }, metadata: _metadata }, _descriptionResolution_initializers, _descriptionResolution_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.UpdateAlertDto = UpdateAlertDto;
