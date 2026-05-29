import { PrismaService } from '../prisma/prisma.service';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';
export declare class MachinesService {
    private prisma;
    constructor(prisma: PrismaService);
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
