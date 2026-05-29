import { AlertsService } from './alerts.service';
import { CreateAlertDto } from './dto/create-alert.dto';
import { AlertStatus, EscaladeNiveau } from '@prisma/client';
export declare class AlertsController {
    private readonly alertsService;
    constructor(alertsService: AlertsService);
    create(dto: CreateAlertDto): Promise<{
        technicien: {
            nom: string;
            prenom: string;
            email: string;
        };
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {}>;
    findAll(statut?: AlertStatus): Promise<({
        technicien: {
            nom: string;
            prenom: string;
        };
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {})[]>;
    getKpis(machineName?: string): Promise<{
        totalAlertes: number;
        mtta: number;
        mttr: number;
        mtbf: number;
        availability: number;
    }>;
    generateSnapshots(): Promise<{
        message: string;
    }>;
    findOne(id: string): Promise<{
        technicien: {
            nom: string;
            prenom: string;
            email: string;
        };
        escalades: (import("@prisma/client/runtime").GetResult<{
            id: string;
            alertId: string;
            niveau: EscaladeNiveau;
            notifiedAt: Date;
            message: string | null;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {}>;
    acquitter(id: string, userId: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {}>;
    demarrer(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {}>;
    resoudre(id: string, descriptionResolution: string, failureType: string): Promise<{
        failureCode: import("@prisma/client/runtime").GetResult<{
            id: string;
            code: string;
            description: string;
            niveauCriticite: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {}>;
    annuler(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        machineName: string;
        ligneProduction: string;
        priority: import(".prisma/client").AlertPriority;
        statut: AlertStatus;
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
    }, unknown> & {}>;
    createEscalade(id: string, niveau: EscaladeNiveau, message?: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        alertId: string;
        niveau: EscaladeNiveau;
        notifiedAt: Date;
        message: string | null;
    }, unknown> & {}>;
    getEscalades(id: string): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        alertId: string;
        niveau: EscaladeNiveau;
        notifiedAt: Date;
        message: string | null;
    }, unknown> & {})[]>;
}
