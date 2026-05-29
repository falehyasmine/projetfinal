import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EscaladesService {
  constructor(private readonly prisma: PrismaService) {}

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
      id:        e.id,
      machine:   e.alert.machineName,
      niveau:    e.niveau,
      statut:    e.alert.statut,
      createdAt: e.alert.createdAt,   // ← from Alert, not Escalade
      updatedAt: e.alert.updatedAt,   // ← from Alert, not Escalade
    }));
  }

  async getSettings() {
    return this.prisma.escaladeConfig.findMany({
      orderBy: { delaiMinutes: 'asc' },
    });
  }

  async updateSettings(settings: any[]) {
    const updates = settings.map(s =>
      this.prisma.escaladeConfig.update({
        where: { id: s.id },
        data:  { delaiMinutes: s.delaiMinutes },
      })
    );
    return this.prisma.$transaction(updates);
  }
}