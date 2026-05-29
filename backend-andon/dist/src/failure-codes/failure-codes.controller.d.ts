import { FailureCodesService } from './failure-codes.service';
import { CreateFailureCodeDto } from './dto/create-failure-code.dto';
import { UpdateFailureCodeDto } from './dto/update-failure-code.dto';
export declare class FailureCodesController {
    private readonly failureCodesService;
    constructor(failureCodesService: FailureCodesService);
    create(createFailureCodeDto: CreateFailureCodeDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        code: string;
        description: string;
        niveauCriticite: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    findAll(): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        code: string;
        description: string;
        niveauCriticite: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {})[]>;
    findOne(id: string): Promise<{
        alerts: (import("@prisma/client/runtime").GetResult<{
            id: string;
            machineName: string;
            ligneProduction: string;
            priority: import(".prisma/client").AlertPriority;
            statut: import(".prisma/client").AlertStatus;
            description: string | null;
            failureCodeId: string | null;
            technicienId: string | null;
            createdById: string | null;
            createdAt: Date;
            acknowledgedAt: Date | null;
            startedAt: Date | null;
            resolvedAt: Date | null;
            updatedAt: Date;
            descriptionResolution: string | null;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        code: string;
        description: string;
        niveauCriticite: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    update(id: string, updateFailureCodeDto: UpdateFailureCodeDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        code: string;
        description: string;
        niveauCriticite: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    remove(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        code: string;
        description: string;
        niveauCriticite: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
}
