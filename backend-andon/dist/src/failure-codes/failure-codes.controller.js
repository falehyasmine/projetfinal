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
exports.FailureCodesController = void 0;
const common_1 = require("@nestjs/common");
const failure_codes_service_1 = require("./failure-codes.service");
const create_failure_code_dto_1 = require("./dto/create-failure-code.dto");
const update_failure_code_dto_1 = require("./dto/update-failure-code.dto");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
let FailureCodesController = class FailureCodesController {
    constructor(failureCodesService) {
        this.failureCodesService = failureCodesService;
    }
    create(createFailureCodeDto) {
        return this.failureCodesService.create(createFailureCodeDto);
    }
    findAll() {
        return this.failureCodesService.findAll();
    }
    findOne(id) {
        return this.failureCodesService.findOne(id);
    }
    update(id, updateFailureCodeDto) {
        return this.failureCodesService.update(id, updateFailureCodeDto);
    }
    remove(id) {
        return this.failureCodesService.remove(id);
    }
};
exports.FailureCodesController = FailureCodesController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN, client_1.Role.ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_failure_code_dto_1.CreateFailureCodeDto]),
    __metadata("design:returntype", void 0)
], FailureCodesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN, client_1.Role.ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FailureCodesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN, client_1.Role.ADMIN, client_1.Role.SUPERVISEUR, client_1.Role.TECHNICIEN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FailureCodesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN, client_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_failure_code_dto_1.UpdateFailureCodeDto]),
    __metadata("design:returntype", void 0)
], FailureCodesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FailureCodesController.prototype, "remove", null);
exports.FailureCodesController = FailureCodesController = __decorate([
    (0, common_1.Controller)('failure-codes'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [failure_codes_service_1.FailureCodesService])
], FailureCodesController);
//# sourceMappingURL=failure-codes.controller.js.map