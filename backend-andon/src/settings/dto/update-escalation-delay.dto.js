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
exports.UpdateEscalationDelayDto = void 0;
var class_validator_1 = require("class-validator");
var UpdateEscalationDelayDto = function () {
    var _a;
    var _technicienDelay_decorators;
    var _technicienDelay_initializers = [];
    var _technicienDelay_extraInitializers = [];
    var _superviseurDelay_decorators;
    var _superviseurDelay_initializers = [];
    var _superviseurDelay_extraInitializers = [];
    var _adminDelay_decorators;
    var _adminDelay_initializers = [];
    var _adminDelay_extraInitializers = [];
    var _reminderInterval_decorators;
    var _reminderInterval_initializers = [];
    var _reminderInterval_extraInitializers = [];
    return _a = /** @class */ (function () {
            function UpdateEscalationDelayDto() {
                this.technicienDelay = __runInitializers(this, _technicienDelay_initializers, void 0);
                this.superviseurDelay = (__runInitializers(this, _technicienDelay_extraInitializers), __runInitializers(this, _superviseurDelay_initializers, void 0));
                this.adminDelay = (__runInitializers(this, _superviseurDelay_extraInitializers), __runInitializers(this, _adminDelay_initializers, void 0));
                this.reminderInterval = (__runInitializers(this, _adminDelay_extraInitializers), __runInitializers(this, _reminderInterval_initializers, void 0));
                __runInitializers(this, _reminderInterval_extraInitializers);
            }
            return UpdateEscalationDelayDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _technicienDelay_decorators = [(0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)];
            _superviseurDelay_decorators = [(0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)];
            _adminDelay_decorators = [(0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)];
            _reminderInterval_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)];
            __esDecorate(null, null, _technicienDelay_decorators, { kind: "field", name: "technicienDelay", static: false, private: false, access: { has: function (obj) { return "technicienDelay" in obj; }, get: function (obj) { return obj.technicienDelay; }, set: function (obj, value) { obj.technicienDelay = value; } }, metadata: _metadata }, _technicienDelay_initializers, _technicienDelay_extraInitializers);
            __esDecorate(null, null, _superviseurDelay_decorators, { kind: "field", name: "superviseurDelay", static: false, private: false, access: { has: function (obj) { return "superviseurDelay" in obj; }, get: function (obj) { return obj.superviseurDelay; }, set: function (obj, value) { obj.superviseurDelay = value; } }, metadata: _metadata }, _superviseurDelay_initializers, _superviseurDelay_extraInitializers);
            __esDecorate(null, null, _adminDelay_decorators, { kind: "field", name: "adminDelay", static: false, private: false, access: { has: function (obj) { return "adminDelay" in obj; }, get: function (obj) { return obj.adminDelay; }, set: function (obj, value) { obj.adminDelay = value; } }, metadata: _metadata }, _adminDelay_initializers, _adminDelay_extraInitializers);
            __esDecorate(null, null, _reminderInterval_decorators, { kind: "field", name: "reminderInterval", static: false, private: false, access: { has: function (obj) { return "reminderInterval" in obj; }, get: function (obj) { return obj.reminderInterval; }, set: function (obj, value) { obj.reminderInterval = value; } }, metadata: _metadata }, _reminderInterval_initializers, _reminderInterval_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.UpdateEscalationDelayDto = UpdateEscalationDelayDto;
