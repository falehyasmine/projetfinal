import { SensorsService } from './sensors.service';
import { CreateSensorDto } from './dto/create-sensor.dto';
export declare class SensorsController {
    private readonly sensorsService;
    constructor(sensorsService: SensorsService);
    create(dto: CreateSensorDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: number;
        createdAt: Date;
        machineId: string;
        airTempK: number | null;
        machineTempK: number | null;
        motorRPM: number | null;
        toolWear: number | null;
        torqueNm: number | null;
    }, unknown> & {}>;
    findAll(): Promise<({
        machine: {
            nom: string;
            ligne: {
                nom: string;
            };
        };
    } & import("@prisma/client/runtime").GetResult<{
        id: number;
        createdAt: Date;
        machineId: string;
        airTempK: number | null;
        machineTempK: number | null;
        motorRPM: number | null;
        toolWear: number | null;
        torqueNm: number | null;
    }, unknown> & {})[]>;
    findLatest(): Promise<import("@prisma/client/runtime").GetResult<{
        id: number;
        createdAt: Date;
        machineId: string;
        airTempK: number | null;
        machineTempK: number | null;
        motorRPM: number | null;
        toolWear: number | null;
        torqueNm: number | null;
    }, unknown> & {}>;
    findLatestMonitoringValues(): Promise<{
        temperature: number;
        ambientTemperature: number;
        current: number;
        vibration: number;
        createdAt: Date;
    }>;
    getDashboardStats(): Promise<{
        avgAirTempK: number;
        avgMachineTempK: number;
        avgMotorRPM: number;
        avgToolWear: number;
        avgTorqueNm: number;
        latestReadings: {
            machineId: string;
            machineName: string;
            airTempK: number;
            machineTempK: number;
            motorRPM: number;
            toolWear: number;
            torqueNm: number;
            createdAt: Date;
        }[];
    }>;
    findByMachine(name: string): Promise<(import("@prisma/client/runtime").GetResult<{
        id: number;
        createdAt: Date;
        machineId: string;
        airTempK: number | null;
        machineTempK: number | null;
        motorRPM: number | null;
        toolWear: number | null;
        torqueNm: number | null;
    }, unknown> & {})[]>;
}
