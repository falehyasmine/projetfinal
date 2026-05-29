import { Injectable } from '@nestjs/common';
import { Prisma, Prediction } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const DAY_LABELS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

@Injectable()
export class PredictionsService {
  constructor(private prisma: PrismaService) {}

  async getIntelligentControlSummary(machineKey?: string) {
    const machine = await this.findMachine(machineKey);

    if (!machine) {
      return {
        machine: null,
        latestPrediction: null,
        latestAnomaly: null,
        weeklyFailures: {
          data: [],
          total: 0,
          peakDay: null,
        },
        updatedAt: new Date().toISOString(),
      };
    }

    const recentRows = await this.prisma.prediction.findMany({
      where: { machineId: machine.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    const latestPrediction =
      recentRows.find((row) => !this.isAnomalyRow(row)) ?? null;
    const latestAnomaly =
      recentRows.find((row) => this.isAnomalyRow(row)) ?? null;

    const weeklyFailures = await this.getWeeklyFailures(machine.id);

    return {
      machine,
      latestPrediction,
      latestAnomaly,
      weeklyFailures,
      updatedAt: new Date().toISOString(),
    };
  }

  private async findMachine(machineKey?: string) {
    if (!machineKey) {
      return this.prisma.machine.findFirst({
        where: { isActive: true },
        include: { ligne: true },
        orderBy: { createdAt: 'asc' },
      });
    }

    const normalized = machineKey.replace(/_/g, ' ').trim();

    return this.prisma.machine.findFirst({
      where: {
        OR: [
          { id: machineKey },
          { nom: machineKey },
          { nom: normalized },
          { nom: { equals: machineKey, mode: Prisma.QueryMode.insensitive } },
          { nom: { equals: normalized, mode: Prisma.QueryMode.insensitive } },
        ],
      },
      include: { ligne: true },
    });
  }

  private async getWeeklyFailures(machineId: string) {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    start.setDate(start.getDate() - 6);

    const rows = await this.prisma.prediction.findMany({
      where: {
        machineId,
        createdAt: { gte: start },
      },
      select: {
        createdAt: true,
        predictedClass: true,
        typePredit: true,
        trigger: true,
      },
    });

    const entries: Array<{ day: string; count: number; key: string }> = [];
    const byKey = new Map<string, { day: string; count: number; key: string }>();

    for (let i = 0; i < 7; i += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      const key = this.buildDateKey(date);
      const entry = { day: DAY_LABELS[date.getDay()], count: 0, key };
      entries.push(entry);
      byKey.set(key, entry);
    }

    for (const row of rows) {
      if (!this.isFailure(row)) continue;
      const key = this.buildDateKey(new Date(row.createdAt));
      const entry = byKey.get(key);
      if (entry) entry.count += 1;
    }

    const data = entries.map(({ day, count }) => ({ day, count }));
    const total = data.reduce((sum, item) => sum + item.count, 0);
    const peak = data.reduce(
      (max, item) => (item.count > max.count ? item : max),
      data[0] ?? { day: '—', count: 0 },
    );

    return {
      data,
      total,
      peakDay: data.length ? peak.day : null,
    };
  }

  private isFailure(
    row: Pick<Prediction, 'predictedClass' | 'typePredit' | 'trigger'>,
  ) {
    const trigger = row.trigger?.toLowerCase() ?? '';
    if (trigger.includes('anomal')) return true;
    if (row.predictedClass != null) {
      return row.predictedClass !== 0;
    }
    if (!row.typePredit) return false;
    return row.typePredit !== 'Normal';
  }

  private isAnomalyRow(row: Pick<Prediction, 'typePredit' | 'trigger' | 'details'>) {
    if (row.typePredit === 'ANOMALY') return true;

    const trigger = row.trigger?.toLowerCase() ?? '';
    if (trigger.includes('anomal')) return true;

    if (!row.details || typeof row.details !== 'object') return false;
    const details = row.details as Record<string, unknown>;

    if (details.is_anomaly === true) return true;
    if (details.anomaly_type || details.anomalyType) return true;
    if (details.anomaly_label || details.anomalyLabel) return true;
    if (details.anomaly_severity || details.severity) return true;

    return false;
  }

  private buildDateKey(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
