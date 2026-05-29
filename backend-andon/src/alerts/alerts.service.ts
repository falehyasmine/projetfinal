import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAlertDto } from './dto/create-alert.dto';
import { AlertStatus, EscaladeNiveau } from '@prisma/client';
import { AlertsGateway } from '../gateway/alerts.gateway';
import { Cron, CronExpression } from '@nestjs/schedule';
import {
  calcMTTA,
  calcMTTR,
  calcMTBF,
  calcAvailability,
  calculateAllKpis,
  calculateMaintenanceKpis,
} from '../kpi';

@Injectable()
export class AlertsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: AlertsGateway,
  ) {}
@Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
async handleDailyKpiSnapshot() {
  console.log(' Cron KPI Snapshot démarré...');
  await this.generateKpiSnapshots();
  console.log(' Cron KPI Snapshot terminé');
}
  async create(dto: CreateAlertDto) {
    const alert = await this.prisma.alert.create({
      data: {
        ...dto,
        statut: AlertStatus.DECLENCHEE,
      },
      include: {
        technicien: { select: { nom: true, prenom: true, email: true } },
      },
    });

    this.gateway.emitNouvelleAlerte(alert);
    return alert;
  }

  async findAll(statut?: AlertStatus) {
    return this.prisma.alert.findMany({
      where: statut ? { statut } : {},
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' },
      ],
      include: {
        technicien: { select: { nom: true, prenom: true } },
      },
    });
  }

  async findOne(id: string) {
    const alert = await this.prisma.alert.findUnique({
      where: { id },
      include: {
        technicien: { select: { nom: true, prenom: true, email: true } },
        escalades: true,
      },
    });
    if (!alert) throw new NotFoundException(`Alerte #${id} introuvable`);
    return alert;
  }

  async acquitter(id: string, technicienId: string) {
    const existing = await this.findOne(id);
    
    // Ne jamais écraser un timestamp déjà enregistré
    const acknowledgedAt = existing.acknowledgedAt || new Date();
    
    const alert = await this.prisma.alert.update({
      where: { id },
      data: {
        statut: AlertStatus.ACQUITTEE,
        technicienId,
        acknowledgedAt,
      },
    });

    this.gateway.emitStatutChange(alert);
    return alert;
  }

  async demarrerIntervention(id: string) {
    const existing = await this.findOne(id);
    
    // Ne jamais écraser un timestamp déjà enregistré
    const startedAt = existing.startedAt || new Date();
    
    const alert = await this.prisma.alert.update({
      where: { id },
      data: {
        statut: AlertStatus.EN_COURS,
        startedAt,
      },
    });

    this.gateway.emitStatutChange(alert);
    return alert;
  }

  async resoudre(id: string, descriptionResolution: string, failureCodeId: string) {
    const existing = await this.findOne(id);
    
    // Ne jamais écraser un timestamp déjà enregistré
    const resolvedAt = existing.resolvedAt || new Date();
    
    const alert = await this.prisma.alert.update({
      where: { id },
      data: {
        statut: AlertStatus.RESOLUE,
        resolvedAt,
        descriptionResolution,
        failureCodeId,
      },
      include: {
        failureCode: true,
      },
    });

    this.gateway.emitStatutChange(alert);

    const kpis = await this.getKpis();
    this.gateway.emitKpisUpdate(kpis);
    
    // Sauvegarder le KPI snapshot après résolution
await this.saveAllKpiSnapshots(alert.machineName);
    return alert;
  }
  async annuler(id: string) {
    const existing = await this.findOne(id);
    
    // Ne jamais écraser un timestamp déjà enregistré
    const resolvedAt = existing.resolvedAt || new Date();
    
    const alert = await this.prisma.alert.update({
      where: { id },
      data: {
        statut: AlertStatus.ANNULEE,
        resolvedAt,
      },
    });

    this.gateway.emitStatutChange(alert);
    return alert;
  }

  async getKpis(machineName?: string) {
    const where = machineName ? { machineName } : {};
    const alertes = await this.prisma.alert.findMany({
      where: { ...where, statut: AlertStatus.RESOLUE },
    });

    //  MTTA : temps entre création et acquittement
    const mttaList = alertes
      .filter(a => a.acknowledgedAt)
      .map(a => (a.acknowledgedAt.getTime() - a.createdAt.getTime()) / 1000 / 60);
    const mtta = mttaList.length > 0
      ? mttaList.reduce((a, b) => a + b, 0) / mttaList.length : 0;

    //  MTTR : temps entre création et résolution complète
    const mttrList = alertes
      .filter(a => a.resolvedAt)
      .map(a => (a.resolvedAt.getTime() - a.createdAt.getTime()) / 1000 / 60);
    const mttr = mttrList.length > 0
      ? mttrList.reduce((a, b) => a + b, 0) / mttrList.length : 0;

    // MTBF : temps moyen entre deux pannes consécutives
    const dates = alertes.map(a => a.createdAt.getTime()).sort();
    const mtbfList = [];
    for (let i = 1; i < dates.length; i++) {
      mtbfList.push((dates[i] - dates[i - 1]) / 1000 / 60);
    }
    const mtbf = mtbfList.length > 0
      ? mtbfList.reduce((a, b) => a + b, 0) / mtbfList.length : 0;

    // Availability : basée sur la période réelle (1ère alerte → maintenant)
    const now = Date.now();
    const oldest = dates.length > 0 ? dates[0] : now;
    const totalTime = (now - oldest) / 1000 / 60 || 24 * 60;
    const downTime = mttrList.reduce((a, b) => a + b, 0);
    const availability = ((totalTime - downTime) / totalTime) * 100;

    return {
      totalAlertes: alertes.length,
      mtta: Math.round(mtta * 10) / 10,
      mttr: Math.round(mttr * 10) / 10,
      mtbf: Math.round(mtbf * 10) / 10,
      availability: Math.round(Math.min(availability, 100) * 10) / 10,
    };
  }

  // ─── KPIs par Machine avec Mode Reporting/Maintenance ───────

  async getMachineKpisReporting(
    machineId: string,
    period: 'day' | 'week' | 'month' | 'quarter',
  ) {
    const machine = await this.prisma.machine.findUnique({
      where: { id: machineId },
    });
    if (!machine) throw new NotFoundException(`Machine #${machineId} introuvable`);

    const { periodStart, periodEnd } = this.getPeriodDates(period);

    // Pour month/quarter, essayer de lire depuis KpiSnapshot
    if (period === 'month' || period === 'quarter') {
      const snapshot = await this.prisma.kpiSnapshot.findFirst({
        where: {
          machineId,
          period,
          periodStart: { gte: periodStart },
        },
        orderBy: { createdAt: 'desc' },
      });

      if (snapshot) {
        return {
          mtta: snapshot.mtta,
          mttr: snapshot.mttr,
          mtbf: snapshot.mtbf,
          availability: snapshot.availability,
          alertCount: snapshot.alertCount,
          periodStart: snapshot.periodStart,
          periodEnd: snapshot.periodEnd,
        };
      }
    }

    // Calcul à la volée
    const alerts = await this.prisma.alert.findMany({
      where: {
        machineName: machine.nom,
        createdAt: {
          gte: periodStart,
          lte: periodEnd,
        },
      },
    });

    const kpis = calculateAllKpis(alerts, periodStart, periodEnd);

    return {
      ...kpis,
      periodStart,
      periodEnd,
    };
  }

  async getMachineKpisMaintenance(machineId: string) {
    const machine = await this.prisma.machine.findUnique({
      where: { id: machineId },
    });
    if (!machine) throw new NotFoundException(`Machine #${machineId} introuvable`);

    const alerts = await this.prisma.alert.findMany({
      where: { machineName: machine.nom },
      orderBy: { createdAt: 'desc' },
    });

    // Vérifier s'il y a un incident encore ouvert
    const hasOpenIncident = alerts.some(
      a => a.statut === AlertStatus.DECLENCHEE || a.statut === AlertStatus.EN_COURS,
    );

    const result = calculateMaintenanceKpis(alerts);

    // Si incident ouvert, mttr et availability sont null
    if (hasOpenIncident) {
      return {
        ...result,
        mttr: null,
        availability: null,
      };
    }

    return result;
  }

  // ─── Génération des Snapshots KPI ───────────────────────────

  async generateKpiSnapshots() {
    const machines = await this.prisma.machine.findMany({
      where: { isActive: true },
    });

    const periods: Array<'day' | 'week' | 'month' | 'quarter'> = [
      'day',
      'week',
      'month',
      'quarter',
    ];

    for (const machine of machines) {
      for (const period of periods) {
        await this.generateSnapshotForMachine(machine.id, machine.nom, period);
      }
    }

    return { message: 'Snapshots generated successfully' };
  }

  private async generateSnapshotForMachine(
    machineId: string,
    machineName: string,
    period: 'day' | 'week' | 'month' | 'quarter',
  ) {
    const { periodStart, periodEnd } = this.getPeriodDatesForSnapshot(period);

    const alerts = await this.prisma.alert.findMany({
      where: {
        machineName,
        createdAt: {
          gte: periodStart,
          lte: periodEnd,
        },
      },
    });

    const kpis = calculateAllKpis(alerts, periodStart, periodEnd);

    await this.prisma.kpiSnapshot.upsert({
      where: {
        machineId_period_periodStart: {
          machineId,
          period,
          periodStart,
        },
      },
      create: {
        machineId,
        period,
        periodStart,
        periodEnd,
        mtta: kpis.mtta,
        mttr: kpis.mttr,
        mtbf: kpis.mtbf,
        availability: kpis.availability,
        alertCount: kpis.alertCount,
      },
      update: {
        mtta: kpis.mtta,
        mttr: kpis.mttr,
        mtbf: kpis.mtbf,
        availability: kpis.availability,
        alertCount: kpis.alertCount,
      },
    });
  }

  private getPeriodDates(period: 'day' | 'week' | 'month' | 'quarter'): {
    periodStart: Date;
    periodEnd: Date;
  } {
    const now = new Date();
    const periodEnd = new Date(now);
    const periodStart = new Date(now);

    switch (period) {
      case 'day':
        periodStart.setHours(0, 0, 0, 0);
        break;
      case 'week':
        periodStart.setDate(periodStart.getDate() - 7);
        break;
      case 'month':
        periodStart.setDate(periodStart.getDate() - 30);
        break;
      case 'quarter':
        periodStart.setDate(periodStart.getDate() - 90);
        break;
    }

    return { periodStart, periodEnd };
  }

  private getPeriodDatesForSnapshot(period: 'day' | 'week' | 'month' | 'quarter'): {
    periodStart: Date;
    periodEnd: Date;
  } {
    const now = new Date();
    const periodEnd = new Date(now);
    periodEnd.setHours(23, 59, 59, 999);
    
    const periodStart = new Date(now);

    switch (period) {
      case 'day':
        // Aujourd'hui
        periodStart.setHours(0, 0, 0, 0);
        break;
      case 'week':
        // 7 derniers jours
        periodStart.setDate(periodStart.getDate() - 7);
        periodStart.setHours(0, 0, 0, 0);
        break;
      case 'month':
        // 30 derniers jours
        periodStart.setDate(periodStart.getDate() - 30);
        periodStart.setHours(0, 0, 0, 0);
        break;
      case 'quarter':
        // 90 derniers jours
        periodStart.setDate(periodStart.getDate() - 90);
        periodStart.setHours(0, 0, 0, 0);
        break;
    }

    return { periodStart, periodEnd };
  }
  
  // ─── Enregistrer une escalade ───────────────────────────────
  
  async createEscalade(alertId: string, niveau: EscaladeNiveau, message?: string) {
    // Vérifier si l'alerte existe
    const alert = await this.findOne(alertId);
    
    // Vérifier si cette escalade n'existe pas déjà
    const existingEscalade = await this.prisma.escalade.findFirst({
      where: {
        alertId,
        niveau,
      },
    });
    
    if (existingEscalade) {
      return existingEscalade; // Déjà enregistrée
    }
    
    // Créer l'escalade
    const escalade = await this.prisma.escalade.create({
      data: {
        alertId,
        niveau,
        message: message || `Escalade vers ${niveau}`,
      },
    });
    
    // Émettre l'événement d'escalade
    this.gateway.emitStatutChange({ ...alert, escalade: true, escaladeNiveau: niveau });
    
    return escalade;
  }
  
  // ─── Récupérer les escalades d'une alerte ───────────────────
  
  async getEscalades(alertId: string) {
    return this.prisma.escalade.findMany({
      where: { alertId },
      orderBy: { notifiedAt: 'asc' },
    });
  }
  
  // ─── Sauvegarder KPI snapshot après résolution ───────────────
  
  async saveKpiSnapshotAfterResolution(machineName: string) {
    try {
      // Trouver la machine
      const machine = await this.prisma.machine.findFirst({
        where: {
          OR: [
            { nom: machineName },
            { nom: { equals: machineName, mode: 'insensitive' } },
          ],
        },
      });
      
      if (!machine) {
        console.warn(`Machine non trouvée pour KPI snapshot: ${machineName}`);
        return null;
      }
      
      const now = new Date();
      const periodStart = new Date(now);
      periodStart.setHours(0, 0, 0, 0);
      const periodEnd = new Date(now);
      periodEnd.setHours(23, 59, 59, 999);
      
      const alerts = await this.prisma.alert.findMany({
        where: {
          machineName,
          createdAt: {
            gte: periodStart,
            lte: periodEnd,
          },
        },
      });
      
      const kpis = calculateAllKpis(alerts, periodStart, periodEnd);
      
      const snapshot = await this.prisma.kpiSnapshot.upsert({
        where: {
          machineId_period_periodStart: {
            machineId: machine.id,
            period: 'day',
            periodStart,
          },
        },
        create: {
          machineId: machine.id,
          period: 'day',
          periodStart,
          periodEnd,
          mtta: kpis.mtta,
          mttr: kpis.mttr,
          mtbf: kpis.mtbf,
          availability: kpis.availability,
          alertCount: kpis.alertCount,
        },
        update: {
          mtta: kpis.mtta,
          mttr: kpis.mttr,
          mtbf: kpis.mtbf,
          availability: kpis.availability,
          alertCount: kpis.alertCount,
        },
      });
      
      console.log(` KPI Snapshot sauvegardé pour ${machineName}`);
      return snapshot;
    } catch (error) {
      console.error(`Erreur sauvegarde KPI snapshot:`);
      return null;
    }
    
  }
  // ─── Sauvegarder KPI snapshots pour toutes les périodes ──────

  async saveAllKpiSnapshots(machineName: string) {
  const nameVariants = [
    machineName,
    machineName.replace(/_/g, ' '),        // Machine_01 → Machine 01
    machineName.replace(/ /g, '_'),        // Machine 01 → Machine_01
    machineName.replace(/_0(\d)/g, ' $1'), // Machine_01 → Machine 1
    machineName.replace(/ 0(\d)/g, ' $1'), // Machine 01 → Machine 1
  ];

  const machine = await this.prisma.machine.findFirst({
    where: { nom: { in: nameVariants } },
  });

  if (!machine) {
    console.warn(`Machine non trouvée: ${machineName} (variants essayés: ${nameVariants.join(', ')})`);
    return;
  }

  console.log(`✅ Machine trouvée: ${machine.nom}`)

  const periods: Array<'day' | 'week' | 'month' | 'quarter'> = [
    'day', 'week', 'month', 'quarter',
  ];

  for (const period of periods) {
    const { periodStart, periodEnd } = this.getPeriodDatesForSnapshot(period);

    const alerts = await this.prisma.alert.findMany({
      where: {
        machineName: { in: nameVariants },
        createdAt: { gte: periodStart, lte: periodEnd },
      },
    });

    const kpis = calculateAllKpis(alerts, periodStart, periodEnd);

    await this.prisma.kpiSnapshot.upsert({
      where: {
        machineId_period_periodStart: {
          machineId: machine.id,
          period,
          periodStart,
        },
      },
      create: {
        machineId: machine.id,
        period,
        periodStart,
        periodEnd,
        mtta: kpis.mtta,
        mttr: kpis.mttr,
        mtbf: kpis.mtbf,
        availability: kpis.availability,
        alertCount: kpis.alertCount,
      },
      update: {
        mtta: kpis.mtta,
        mttr: kpis.mttr,
        mtbf: kpis.mtbf,
        availability: kpis.availability,
        alertCount: kpis.alertCount,
      },
    });

    console.log(`KPI Snapshot [${period}] sauvegardé pour ${machine.nom}`);
  }
}
}