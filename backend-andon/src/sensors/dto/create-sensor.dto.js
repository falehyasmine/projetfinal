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
exports.CreateSensorDto = void 0;
var class_validator_1 = require("class-validator");
var CreateSensorDto = function () {
    var _a;
    var _machineId_decorators;
    var _machineId_initializers = [];
    var _machineId_extraInitializers = [];
    var _airTempK_decorators;
    var _airTempK_initializers = [];
    var _airTempK_extraInitializers = [];
    var _machineTempK_decorators;
    var _machineTempK_initializers = [];
    var _machineTempK_extraInitializers = [];
    var _motorRPM_decorators;
    var _motorRPM_initializers = [];
    var _motorRPM_extraInitializers = [];
    var _toolWear_decorators;
    var _toolWear_initializers = [];
    var _toolWear_extraInitializers = [];
    return _a = /** @class */ (function () {
            function CreateSensorDto() {
                this.machineId = __runInitializers(this, _machineId_initializers, void 0);
                this.airTempK = (__runInitializers(this, _machineId_extraInitializers), __runInitializers(this, _airTempK_initializers, void 0));
                this.machineTempK = (__runInitializers(this, _airTempK_extraInitializers), __runInitializers(this, _machineTempK_initializers, void 0));
                this.motorRPM = (__runInitializers(this, _machineTempK_extraInitializers), __runInitializers(this, _motorRPM_initializers, void 0));
                this.toolWear = (__runInitializers(this, _motorRPM_extraInitializers), __runInitializers(this, _toolWear_initializers, void 0));
                __runInitializers(this, _toolWear_extraInitializers);
            }
            return CreateSensorDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _machineId_decorators = [(0, class_validator_1.IsString)()];
            _airTempK_decorators = [(0, class_validator_1.IsNumber)(), (0, class_validator_1.IsOptional)()];
            _machineTempK_decorators = [(0, class_validator_1.IsNumber)(), (0, class_validator_1.IsOptional)()];
            _motorRPM_decorators = [(0, class_validator_1.IsNumber)(), (0, class_validator_1.IsOptional)()];
            _toolWear_decorators = [(0, class_validator_1.IsNumber)(), (0, class_validator_1.IsOptional)()];
            __esDecorate(null, null, _machineId_decorators, { kind: "field", name: "machineId", static: false, private: false, access: { has: function (obj) { return "machineId" in obj; }, get: function (obj) { return obj.machineId; }, set: function (obj, value) { obj.machineId = value; } }, metadata: _metadata }, _machineId_initializers, _machineId_extraInitializers);
            __esDecorate(null, null, _airTempK_decorators, { kind: "field", name: "airTempK", static: false, private: false, access: { has: function (obj) { return "airTempK" in obj; }, get: function (obj) { return obj.airTempK; }, set: function (obj, value) { obj.airTempK = value; } }, metadata: _metadata }, _airTempK_initializers, _airTempK_extraInitializers);
            __esDecorate(null, null, _machineTempK_decorators, { kind: "field", name: "machineTempK", static: false, private: false, access: { has: function (obj) { return "machineTempK" in obj; }, get: function (obj) { return obj.machineTempK; }, set: function (obj, value) { obj.machineTempK = value; } }, metadata: _metadata }, _machineTempK_initializers, _machineTempK_extraInitializers);
            __esDecorate(null, null, _motorRPM_decorators, { kind: "field", name: "motorRPM", static: false, private: false, access: { has: function (obj) { return "motorRPM" in obj; }, get: function (obj) { return obj.motorRPM; }, set: function (obj, value) { obj.motorRPM = value; } }, metadata: _metadata }, _motorRPM_initializers, _motorRPM_extraInitializers);
            __esDecorate(null, null, _toolWear_decorators, { kind: "field", name: "toolWear", static: false, private: false, access: { has: function (obj) { return "toolWear" in obj; }, get: function (obj) { return obj.toolWear; }, set: function (obj, value) { obj.toolWear = value; } }, metadata: _metadata }, _toolWear_initializers, _toolWear_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.CreateSensorDto = CreateSensorDto;
