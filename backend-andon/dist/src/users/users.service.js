"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = __importStar(require("bcryptjs"));
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        const { email, password, nom, prenom, role, poste, ligneAffectee, carteRFID_UID } = data;
        if (!email || !password || !nom || !prenom) {
            throw new common_1.BadRequestException('Les champs email, password, nom, prenom sont obligatoires');
        }
        const existing = await this.prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
        if (existing) {
            throw new common_1.ConflictException(`L'email ${email} est déjà utilisé`);
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.prisma.user.create({
            data: {
                email: email.toLowerCase().trim(),
                password: hashedPassword,
                nom,
                prenom,
                role: role || 'TECHNICIEN',
                poste: poste || null,
                ligneAffectee: ligneAffectee || null,
                carteRFID_UID: carteRFID_UID || null,
                isActive: true,
            },
        });
        const { password: _, refreshToken, ...result } = user;
        return result;
    }
    async findAll() {
        const users = await this.prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
        return users.map(({ password, refreshToken, ...u }) => u);
    }
    async findOne(id) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException(`Utilisateur #${id} introuvable`);
        const { password, refreshToken, ...result } = user;
        return result;
    }
    async update(id, data) {
        await this.findOne(id);
        const { password, refreshToken, id: _id, createdAt, ...safeData } = data;
        if (password !== undefined) {
            throw new common_1.BadRequestException("Utilisez l'endpoint /auth/change-password pour modifier le mot de passe");
        }
        if (safeData.email) {
            safeData.email = safeData.email.toLowerCase().trim();
            const existing = await this.prisma.user.findUnique({
                where: { email: safeData.email },
            });
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException(`L'email ${safeData.email} est déjà utilisé`);
            }
        }
        const user = await this.prisma.user.update({
            where: { id },
            data: safeData,
        });
        const { password: _, refreshToken: __, ...result } = user;
        return result;
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.user.delete({ where: { id } });
        return { message: 'Utilisateur supprimé avec succès' };
    }
    async toggleActive(id) {
        const user = await this.findOne(id);
        const updated = await this.prisma.user.update({
            where: { id },
            data: { isActive: !user.isActive },
        });
        const { password, refreshToken, ...result } = updated;
        return result;
    }
    async findByRFID(uid) {
        const user = await this.prisma.user.findFirst({
            where: { carteRFID_UID: uid },
            select: {
                id: true,
                nom: true,
                prenom: true,
                role: true,
                carteRFID_UID: true,
                isActive: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Aucun utilisateur avec la carte RFID : ${uid}`);
        }
        return user;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map