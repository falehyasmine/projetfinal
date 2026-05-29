"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertsController = void 0;
const common_1 = require("@nestjs/common");
const alerts_service_1 = require("./alerts.service");
const create_alert_dto_1 = require("./dto/create-alert.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const client_1 = require("@prisma/client");
let AlertsController = class AlertsController {
    constructor(alertsService) {
        this.alertsService = alertsService;
    }
    create(dto) {
        return this.alertsService.create(dto);
    }
    findAll(statut) {
        return this.alertsService.findAll(statut);
    }
    getKpis(machineName) {
        return this.alertsService.getKpis(machineName);
    }
    generateSnapshots() {
        return this.alertsService.generateKpiSnapshots();
    }
    findOne(id) {
        return this.alertsService.findOne(id);
    }
    acquitter(id, userId) {
        return this.alertsService.acquitter(id, userId);
    }
    demarrer(id) {
        return this.alertsService.demarrerIntervention(id);
    }
    resoudre(id, descriptionResolution, failureType) {
        return this.alertsService.resoudre(id, descriptionResolution, failureType);
    }
    annuler(id) {
        return this.alertsService.annuler(id);
    }
    createEscalade(id, niveau, message) {
        return this.alertsService.createEscalade(id, niveau, message);
    }
    getEscalades(id) {
        return this.alertsService.getEscalades(id);
    }
};
exports.AlertsController = AlertsController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(client_1.Role.OPERATEUR, client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_alert_dto_1.CreateAlertDto]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __param(0, (0, common_1.Query)('statut')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('kpis'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR),
    __param(0, (0, common_1.Query)('machineName')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "getKpis", null);
__decorate([
    (0, common_1.Post)('kpis/generate-snapshots'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "generateSnapshots", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/acquitter'),
    (0, roles_decorator_1.Roles)(client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "acquitter", null);
__decorate([
    (0, common_1.Patch)(':id/demarrer'),
    (0, roles_decorator_1.Roles)(client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "demarrer", null);
__decorate([
    (0, common_1.Patch)(':id/resoudre'),
    (0, roles_decorator_1.Roles)(client_1.Role.TECHNICIEN, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('descriptionResolution')),
    __param(2, (0, common_1.Body)('failureType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "resoudre", null);
__decorate([
    (0, common_1.Patch)(':id/annuler'),
    (0, roles_decorator_1.Roles)(client_1.Role.OPERATEUR, client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "annuler", null);
__decorate([
    (0, common_1.Post)(':id/escalade'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('niveau')),
    __param(2, (0, common_1.Body)('message')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "createEscalade", null);
__decorate([
    (0, common_1.Get)(':id/escalades'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.SUPER_ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AlertsController.prototype, "getEscalades", null);
exports.AlertsController = AlertsController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('alerts'),
    __metadata("design:paramtypes", [alerts_service_1.AlertsService])
], AlertsController);
//# sourceMappingURL=alerts.controller.js.map