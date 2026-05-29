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
exports.EscaladesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EscaladesService = class EscaladesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        const escalades = await this.prisma.escalade.findMany({
            include: {
                alert: {
                    select: {
                        machineName: true,
                        statut: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                },
            },
            orderBy: { notifiedAt: 'desc' },
        });
        return escalades.map(e => ({
            id: e.id,
            machine: e.alert.machineName,
            niveau: e.niveau,
            statut: e.alert.statut,
            createdAt: e.alert.createdAt,
            updatedAt: e.alert.updatedAt,
        }));
    }
    async getSettings() {
        return this.prisma.escaladeConfig.findMany({
            orderBy: { delaiMinutes: 'asc' },
        });
    }
    async updateSettings(settings) {
        const updates = settings.map(s => this.prisma.escaladeConfig.update({
            where: { id: s.id },
            data: { delaiMinutes: s.delaiMinutes },
        }));
        return this.prisma.$transaction(updates);
    }
};
exports.EscaladesService = EscaladesService;
exports.EscaladesService = EscaladesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EscaladesService);
//# sourceMappingURL=escalades.service.js.map