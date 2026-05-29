 
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSensorDto } from './dto/create-sensor.dto';

@Injectable()
export class SensorsService {
  constructor(private prisma: PrismaService) {}

  private toCelsius(value?: number | null): number | null {
    if (value == null) return null;
    return parseFloat((value - 273.15).toFixed(1));
  }

  private estimateCurrent(torque?: number | null, rpm?: number | null): number | null {
    if (torque == null || rpm == null || rpm <= 0) return null;
    return parseFloat(((torque * ((rpm * 2 * Math.PI) / 60)) / (220 * 0.85)).toFixed(2));
  }

  // ====== Créer une entrée ======
  async create(dto: CreateSensorDto) {
    return this.prisma.sensorData.create({
      data: {
        machineId:    dto.machineId,
        airTempK:     dto.airTempK,
        machineTempK: dto.machineTempK,
        motorRPM:     dto.motorRPM,
        toolWear:     dto.toolWear,
        
      },
    });
  }

  // ====== Récupérer toutes les données ======
  async findAll() {
    return this.prisma.sensorData.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,  // 100 dernières entrées
      include: {
        machine: {
          select: {
            nom: true,
            ligne: {
              select: { nom: true }
            }
          }
        }
      }
    });
  }

  // ====== Dernière valeur ======
  async findLatest() {
    return this.prisma.sensorData.findFirst({
      orderBy: { createdAt: 'desc' },
    });
  }

  // ====== Dernières valeurs pour monitoring (4 graphes) ======
  async findLatestMonitoringValues() {
    const latest = await this.prisma.sensorData.findFirst({
      orderBy: { createdAt: 'desc' },
      select: {
        airTempK: true,
        machineTempK: true,
        motorRPM: true,
        torqueNm: true,
        createdAt: true,
      },
    });

    if (!latest) {
      return {
        temperature: null,
        ambientTemperature: null,
        current: null,
        vibration: null,
        createdAt: null,
      };
    }

    return {
      temperature: this.toCelsius(latest.machineTempK),
      ambientTemperature: this.toCelsius(latest.airTempK),
      current: this.estimateCurrent(latest.torqueNm, latest.motorRPM),
      vibration: latest.motorRPM != null ? parseFloat(latest.motorRPM.toFixed(0)) : null,
      createdAt: latest.createdAt,
    };
  }

  // ====== Données par machine ======
  async findByMachine(machineId: string) {
    return this.prisma.sensorData.findMany({
      where: { machineId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  // ====== Statistiques Dashboard ======
  async getDashboardStats() {
    // Récupérer les 10 dernières lectures de chaque machine
    const allSensors = await this.prisma.sensorData.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: { machine: true },
    });

    // Calculer les moyennes
    if (allSensors.length === 0) {
      return {
        avgAirTempK: 0,
        avgMachineTempK: 0,
        avgMotorRPM: 0,
        avgToolWear: 0,
        avgTorqueNm: 0,
        latestReadings: [],
      };
    }

    const avgAirTempK = allSensors.reduce((sum, s) => sum + (s.airTempK || 0), 0) / allSensors.length;
    const avgMachineTempK = allSensors.reduce((sum, s) => sum + (s.machineTempK || 0), 0) / allSensors.length;
    const avgMotorRPM = allSensors.reduce((sum, s) => sum + (s.motorRPM || 0), 0) / allSensors.length;
    const avgToolWear = allSensors.reduce((sum, s) => sum + (s.toolWear || 0), 0) / allSensors.length;
    const avgTorqueNm = allSensors.reduce((sum, s) => sum + (s.torqueNm || 0), 0) / allSensors.length;

    return {
      avgAirTempK: parseFloat(avgAirTempK.toFixed(2)),
      avgMachineTempK: parseFloat(avgMachineTempK.toFixed(2)),
      avgMotorRPM: parseFloat(avgMotorRPM.toFixed(2)),
      avgToolWear: parseFloat(avgToolWear.toFixed(2)),
      avgTorqueNm: parseFloat(avgTorqueNm.toFixed(2)),
      latestReadings: allSensors.slice(0, 5).map(s => ({
        machineId: s.machineId,
        machineName: s.machine?.nom || 'Unknown',
        airTempK: s.airTempK,
        machineTempK: s.machineTempK,
        motorRPM: s.motorRPM,
        toolWear: s.toolWear,
        torqueNm: s.torqueNm,
        createdAt: s.createdAt,
      })),
    };
  }
}
