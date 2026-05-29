import { PrismaService } from '../prisma/prisma.service';
export declare class EscaladesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        machine: string;
        niveau: import(".prisma/client").EscaladeNiveau;
        statut: import(".prisma/client").AlertStatus;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getSettings(): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        niveau: import(".prisma/client").EscaladeNiveau;
        delaiMinutes: number;
        updatedAt: Date;
    }, unknown> & {})[]>;
    updateSettings(settings: any[]): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        niveau: import(".prisma/client").EscaladeNiveau;
        delaiMinutes: number;
        updatedAt: Date;
    }, unknown> & {})[]>;
}
