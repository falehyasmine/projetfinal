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
Object.defineProperty(exports, "__esModule", { value: true });
exports.FailureCodesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let FailureCodesService = class FailureCodesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createFailureCodeDto) {
        try {
            return await this.prisma.failureCode.create({
                data: createFailureCodeDto,
            });
        }
        catch (error) {
            if (error.code === 'P2002') {
                throw new common_1.ConflictException('Un code de panne avec ce code existe déjà');
            }
            throw error;
        }
    }
    async findAll() {
        return await this.prisma.failureCode.findMany({
            where: { isActive: true },
            orderBy: { code: 'asc' },
        });
    }
    async findOne(id) {
        const failureCode = await this.prisma.failureCode.findUnique({
            where: { id },
            include: {
                alerts: true,
            },
        });
        if (!failureCode) {
            throw new common_1.NotFoundException(`Code de panne avec l'id ${id} introuvable`);
        }
        return failureCode;
    }
    async update(id, updateFailureCodeDto) {
        try {
            return await this.prisma.failureCode.update({
                where: { id },
                data: updateFailureCodeDto,
            });
        }
        catch (error) {
            if (error.code === 'P2025') {
                throw new common_1.NotFoundException(`Code de panne avec l'id ${id} introuvable`);
            }
            if (error.code === 'P2002') {
                throw new common_1.ConflictException('Un code de panne avec ce code existe déjà');
            }
            throw error;
        }
    }
    async remove(id) {
        try {
            return await this.prisma.failureCode.update({
                where: { id },
                data: { isActive: false },
            });
        }
        catch (error) {
            if (error.code === 'P2025') {
                throw new common_1.NotFoundException(`Code de panne avec l'id ${id} introuvable`);
            }
            throw error;
        }
    }
};
exports.FailureCodesService = FailureCodesService;
exports.FailureCodesService = FailureCodesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FailureCodesService);
//# sourceMappingURL=failure-codes.service.js.map