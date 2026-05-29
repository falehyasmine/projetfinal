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
exports.CreateUserDto = void 0;
var client_1 = require("@prisma/client");
var class_validator_1 = require("class-validator");
var CreateUserDto = function () {
    var _a;
    var _email_decorators;
    var _email_initializers = [];
    var _email_extraInitializers = [];
    var _password_decorators;
    var _password_initializers = [];
    var _password_extraInitializers = [];
    var _nom_decorators;
    var _nom_initializers = [];
    var _nom_extraInitializers = [];
    var _prenom_decorators;
    var _prenom_initializers = [];
    var _prenom_extraInitializers = [];
    var _role_decorators;
    var _role_initializers = [];
    var _role_extraInitializers = [];
    var _poste_decorators;
    var _poste_initializers = [];
    var _poste_extraInitializers = [];
    var _ligneAffectee_decorators;
    var _ligneAffectee_initializers = [];
    var _ligneAffectee_extraInitializers = [];
    var _carteRFID_UID_decorators;
    var _carteRFID_UID_initializers = [];
    var _carteRFID_UID_extraInitializers = [];
    return _a = /** @class */ (function () {
            function CreateUserDto() {
                this.email = __runInitializers(this, _email_initializers, void 0);
                this.password = (__runInitializers(this, _email_extraInitializers), __runInitializers(this, _password_initializers, void 0));
                this.nom = (__runInitializers(this, _password_extraInitializers), __runInitializers(this, _nom_initializers, void 0));
                this.prenom = (__runInitializers(this, _nom_extraInitializers), __runInitializers(this, _prenom_initializers, void 0));
                this.role = (__runInitializers(this, _prenom_extraInitializers), __runInitializers(this, _role_initializers, void 0));
                this.poste = (__runInitializers(this, _role_extraInitializers), __runInitializers(this, _poste_initializers, void 0));
                this.ligneAffectee = (__runInitializers(this, _poste_extraInitializers), __runInitializers(this, _ligneAffectee_initializers, void 0));
                this.carteRFID_UID = (__runInitializers(this, _ligneAffectee_extraInitializers), __runInitializers(this, _carteRFID_UID_initializers, void 0));
                __runInitializers(this, _carteRFID_UID_extraInitializers);
            }
            return CreateUserDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _email_decorators = [(0, class_validator_1.IsEmail)()];
            _password_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.MinLength)(8)];
            _nom_decorators = [(0, class_validator_1.IsString)()];
            _prenom_decorators = [(0, class_validator_1.IsString)()];
            _role_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsEnum)(client_1.Role)];
            _poste_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _ligneAffectee_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            _carteRFID_UID_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            __esDecorate(null, null, _email_decorators, { kind: "field", name: "email", static: false, private: false, access: { has: function (obj) { return "email" in obj; }, get: function (obj) { return obj.email; }, set: function (obj, value) { obj.email = value; } }, metadata: _metadata }, _email_initializers, _email_extraInitializers);
            __esDecorate(null, null, _password_decorators, { kind: "field", name: "password", static: false, private: false, access: { has: function (obj) { return "password" in obj; }, get: function (obj) { return obj.password; }, set: function (obj, value) { obj.password = value; } }, metadata: _metadata }, _password_initializers, _password_extraInitializers);
            __esDecorate(null, null, _nom_decorators, { kind: "field", name: "nom", static: false, private: false, access: { has: function (obj) { return "nom" in obj; }, get: function (obj) { return obj.nom; }, set: function (obj, value) { obj.nom = value; } }, metadata: _metadata }, _nom_initializers, _nom_extraInitializers);
            __esDecorate(null, null, _prenom_decorators, { kind: "field", name: "prenom", static: false, private: false, access: { has: function (obj) { return "prenom" in obj; }, get: function (obj) { return obj.prenom; }, set: function (obj, value) { obj.prenom = value; } }, metadata: _metadata }, _prenom_initializers, _prenom_extraInitializers);
            __esDecorate(null, null, _role_decorators, { kind: "field", name: "role", static: false, private: false, access: { has: function (obj) { return "role" in obj; }, get: function (obj) { return obj.role; }, set: function (obj, value) { obj.role = value; } }, metadata: _metadata }, _role_initializers, _role_extraInitializers);
            __esDecorate(null, null, _poste_decorators, { kind: "field", name: "poste", static: false, private: false, access: { has: function (obj) { return "poste" in obj; }, get: function (obj) { return obj.poste; }, set: function (obj, value) { obj.poste = value; } }, metadata: _metadata }, _poste_initializers, _poste_extraInitializers);
            __esDecorate(null, null, _ligneAffectee_decorators, { kind: "field", name: "ligneAffectee", static: false, private: false, access: { has: function (obj) { return "ligneAffectee" in obj; }, get: function (obj) { return obj.ligneAffectee; }, set: function (obj, value) { obj.ligneAffectee = value; } }, metadata: _metadata }, _ligneAffectee_initializers, _ligneAffectee_extraInitializers);
            __esDecorate(null, null, _carteRFID_UID_decorators, { kind: "field", name: "carteRFID_UID", static: false, private: false, access: { has: function (obj) { return "carteRFID_UID" in obj; }, get: function (obj) { return obj.carteRFID_UID; }, set: function (obj, value) { obj.carteRFID_UID = value; } }, metadata: _metadata }, _carteRFID_UID_initializers, _carteRFID_UID_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.CreateUserDto = CreateUserDto;
