import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // POST → Créer un nouvel utilisateur (signup)
  async create(data: any) {
    const { email, password, nom, prenom, role, poste, ligneAffectee, carteRFID_UID } = data;

    // Validation des champs requis
    if (!email || !password || !nom || !prenom) {
      throw new BadRequestException('Les champs email, password, nom, prenom sont obligatoires');
    }

    // Vérifier l'email n'existe pas
    const existing = await this.prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (existing) {
      throw new ConflictException(`L'email ${email} est déjà utilisé`);
    }

    // Hasher le password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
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

    // Retourner sans le password
    const { password: _, refreshToken, ...result } = user;
    return result;
  }

  async findAll() {
    const users = await this.prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    return users.map(({ password, refreshToken, ...u }) => u);
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException(`Utilisateur #${id} introuvable`);
    const { password, refreshToken, ...result } = user;
    return result;
  }

  // ✅ CORRIGÉ — Ne jamais écraser password/refreshToken via cet endpoint
  async update(id: string, data: any) {
    await this.findOne(id);

    // 🔒 Extraire et bloquer les champs sensibles
    const {
      password,
      refreshToken,
      id: _id,
      createdAt,
      ...safeData
    } = data;

    // ⛔ Refuser toute tentative de modifier le password ici
    if (password !== undefined) {
      throw new BadRequestException(
        "Utilisez l'endpoint /auth/change-password pour modifier le mot de passe",
      );
    }

    // Normaliser l'email si modifié
    if (safeData.email) {
      safeData.email = safeData.email.toLowerCase().trim();

      // Vérifier que le nouvel email n'est pas déjà utilisé par un autre utilisateur
      const existing = await this.prisma.user.findUnique({
        where: { email: safeData.email },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(`L'email ${safeData.email} est déjà utilisé`);
      }
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: safeData, // ✅ uniquement les champs sûrs (nom, prenom, email, role, poste...)
    });

    const { password: _, refreshToken: __, ...result } = user;
    return result;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.user.delete({ where: { id } });
    return { message: 'Utilisateur supprimé avec succès' };
  }

  async toggleActive(id: string) {
    const user = await this.findOne(id);
    const updated = await this.prisma.user.update({
      where: { id },
      data: { isActive: !user.isActive },
    });
    const { password, refreshToken, ...result } = updated;
    return result;
  }

  async findByRFID(uid: string) {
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
      throw new NotFoundException(`Aucun utilisateur avec la carte RFID : ${uid}`);
    }

    return user;
  }
}