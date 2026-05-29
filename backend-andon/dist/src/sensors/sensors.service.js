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
exports.SensorsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SensorsService = class SensorsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    toCelsius(value) {
        if (value == null)
            return null;
        return parseFloat((value - 273.15).toFixed(1));
    }
    estimateCurrent(torque, rpm) {
        if (torque == null || rpm == null || rpm <= 0)
            return null;
        return parseFloat(((torque * ((rpm * 2 * Math.PI) / 60)) / (220 * 0.85)).toFixed(2));
    }
    async create(dto) {
        return this.prisma.sensorData.create({
            data: {
                machineId: dto.machineId,
                airTempK: dto.airTempK,
                machineTempK: dto.machineTempK,
                motorRPM: dto.motorRPM,
                toolWear: dto.toolWear,
            },
        });
    }
    async findAll() {
        return this.prisma.sensorData.findMany({
            orderBy: { createdAt: 'desc' },
            take: 100,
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
    async findLatest() {
        return this.prisma.sensorData.findFirst({
            orderBy: { createdAt: 'desc' },
        });
    }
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
    async findByMachine(machineId) {
        return this.prisma.sensorData.findMany({
            where: { machineId },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
    }
    async getDashboardStats() {
        const allSensors = await this.prisma.sensorData.findMany({
            orderBy: { createdAt: 'desc' },
            take: 100,
            include: { machine: true },
        });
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
};
exports.SensorsService = SensorsService;
exports.SensorsService = SensorsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SensorsService);
//# sourceMappingURL=sensors.service.js.map