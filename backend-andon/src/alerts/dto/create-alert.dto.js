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
exports.CreateAlertDto = void 0;
var class_validator_1 = require("class-validator");
var client_1 = require("@prisma/client");
var CreateAlertDto = function () {
    var _a;
    var _machineName_decorators;
    var _machineName_initializers = [];
    var _machineName_extraInitializers = [];
    var _ligneProduction_decorators;
    var _ligneProduction_initializers = [];
    var _ligneProduction_extraInitializers = [];
    var _failureType_decorators;
    var _failureType_initializers = [];
    var _failureType_extraInitializers = [];
    var _description_decorators;
    var _description_initializers = [];
    var _description_extraInitializers = [];
    var _priority_decorators;
    var _priority_initializers = [];
    var _priority_extraInitializers = [];
    return _a = /** @class */ (function () {
            function CreateAlertDto() {
                this.machineName = __runInitializers(this, _machineName_initializers, void 0);
                this.ligneProduction = (__runInitializers(this, _machineName_extraInitializers), __runInitializers(this, _ligneProduction_initializers, void 0));
                this.failureType = (__runInitializers(this, _ligneProduction_extraInitializers), __runInitializers(this, _failureType_initializers, void 0));
                this.description = (__runInitializers(this, _failureType_extraInitializers), __runInitializers(this, _description_initializers, void 0));
                this.priority = (__runInitializers(this, _description_extraInitializers), __runInitializers(this, _priority_initializers, void 0));
                __runInitializers(this, _priority_extraInitializers);
            }
            return CreateAlertDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _machineName_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)()];
            _ligneProduction_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)()];
            _failureType_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _description_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _priority_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsEnum)(client_1.AlertPriority)];
            __esDecorate(null, null, _machineName_decorators, { kind: "field", name: "machineName", static: false, private: false, access: { has: function (obj) { return "machineName" in obj; }, get: function (obj) { return obj.machineName; }, set: function (obj, value) { obj.machineName = value; } }, metadata: _metadata }, _machineName_initializers, _machineName_extraInitializers);
            __esDecorate(null, null, _ligneProduction_decorators, { kind: "field", name: "ligneProduction", static: false, private: false, access: { has: function (obj) { return "ligneProduction" in obj; }, get: function (obj) { return obj.ligneProduction; }, set: function (obj, value) { obj.ligneProduction = value; } }, metadata: _metadata }, _ligneProduction_initializers, _ligneProduction_extraInitializers);
            __esDecorate(null, null, _failureType_decorators, { kind: "field", name: "failureType", static: false, private: false, access: { has: function (obj) { return "failureType" in obj; }, get: function (obj) { return obj.failureType; }, set: function (obj, value) { obj.failureType = value; } }, metadata: _metadata }, _failureType_initializers, _failureType_extraInitializers);
            __esDecorate(null, null, _description_decorators, { kind: "field", name: "description", static: false, private: false, access: { has: function (obj) { return "description" in obj; }, get: function (obj) { return obj.description; }, set: function (obj, value) { obj.description = value; } }, metadata: _metadata }, _description_initializers, _description_extraInitializers);
            __esDecorate(null, null, _priority_decorators, { kind: "field", name: "priority", static: false, private: false, access: { has: function (obj) { return "priority" in obj; }, get: function (obj) { return obj.priority; }, set: function (obj, value) { obj.priority = value; } }, metadata: _metadata }, _priority_initializers, _priority_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.CreateAlertDto = CreateAlertDto;
