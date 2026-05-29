import { MachinesService } from './machines.service';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';
import { AlertsService } from '../alerts/alerts.service';
export declare class MachinesController {
    private readonly machinesService;
    private readonly alertsService;
    constructor(machinesService: MachinesService, alertsService: AlertsService);
    create(createMachineDto: CreateMachineDto): Promise<{
        ligne: import("@prisma/client/runtime").GetResult<{
            id: string;
            nom: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        nom: string;
        description: string | null;
        isActive: boolean;
        ligneId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    findAll(): Promise<({
        ligne: {
            id: string;
            nom: string;
        };
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        nom: string;
        description: string | null;
        isActive: boolean;
        ligneId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {})[]>;
    findOne(id: string): Promise<{
        ligne: import("@prisma/client/runtime").GetResult<{
            id: string;
            nom: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
        sensorData: (import("@prisma/client/runtime").GetResult<{
            id: number;
            createdAt: Date;
            machineId: string;
            airTempK: number | null;
            machineTempK: number | null;
            motorRPM: number | null;
            toolWear: number | null;
            torqueNm: number | null;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        nom: string;
        description: string | null;
        isActive: boolean;
        ligneId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    getMachineKpis(id: string, mode?: 'reporting' | 'maintenance', period?: 'day' | 'week' | 'month' | 'quarter'): Promise<{
        mtta: number | null;
        mttr: number | null;
        mtbf: number | null;
        availability: number | null;
        lastFailureAt: Date | null;
        timeSinceLastFailure: number | null;
    } | {
        mtta: number;
        mttr: number;
        mtbf: number;
        availability: number;
        alertCount: number;
        periodStart: Date;
        periodEnd: Date;
    }>;
    update(id: string, updateMachineDto: UpdateMachineDto): Promise<{
        ligne: import("@prisma/client/runtime").GetResult<{
            id: string;
            nom: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        nom: string;
        description: string | null;
        isActive: boolean;
        ligneId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    remove(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        nom: string;
        description: string | null;
        isActive: boolean;
        ligneId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
}
