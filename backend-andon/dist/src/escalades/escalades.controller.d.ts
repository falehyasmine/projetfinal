import { EscaladesService } from './escalades.service';
export declare class EscaladesController {
    private readonly escaladeService;
    constructor(escaladeService: EscaladesService);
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
