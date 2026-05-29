import { PrismaService } from '../prisma/prisma.service';
import { CreateAlertDto } from './dto/create-alert.dto';
import { AlertStatus, EscaladeNiveau } from '@prisma/client';
import { AlertsGateway } from '../gateway/alerts.gateway';
export declare class AlertsService {
    private readonly prisma;
    private readonly gateway;
    constructor(prisma: PrismaService, gateway: AlertsGateway);
    handleDailyKpiSnapshot(): Promise<void>;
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
    acquitter(id: string, technicienId: string): Promise<import("@prisma/client/runtime").GetResult<{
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
    demarrerIntervention(id: string): Promise<import("@prisma/client/runtime").GetResult<{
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
    resoudre(id: string, descriptionResolution: string, failureCodeId: string): Promise<{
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
    getKpis(machineName?: string): Promise<{
        totalAlertes: number;
        mtta: number;
        mttr: number;
        mtbf: number;
        availability: number;
    }>;
    getMachineKpisReporting(machineId: string, period: 'day' | 'week' | 'month' | 'quarter'): Promise<{
        mtta: number;
        mttr: number;
        mtbf: number;
        availability: number;
        alertCount: number;
        periodStart: Date;
        periodEnd: Date;
    }>;
    getMachineKpisMaintenance(machineId: string): Promise<{
        mtta: number | null;
        mttr: number | null;
        mtbf: number | null;
        availability: number | null;
        lastFailureAt: Date | null;
        timeSinceLastFailure: number | null;
    }>;
    generateKpiSnapshots(): Promise<{
        message: string;
    }>;
    private generateSnapshotForMachine;
    private getPeriodDates;
    private getPeriodDatesForSnapshot;
    createEscalade(alertId: string, niveau: EscaladeNiveau, message?: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        alertId: string;
        niveau: EscaladeNiveau;
        notifiedAt: Date;
        message: string | null;
    }, unknown> & {}>;
    getEscalades(alertId: string): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        alertId: string;
        niveau: EscaladeNiveau;
        notifiedAt: Date;
        message: string | null;
    }, unknown> & {})[]>;
    saveKpiSnapshotAfterResolution(machineName: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        machineId: string;
        period: string;
        periodStart: Date;
        periodEnd: Date;
        mtta: number | null;
        mttr: number | null;
        mtbf: number | null;
        availability: number | null;
        alertCount: number;
        createdAt: Date;
    }, unknown> & {}>;
    saveAllKpiSnapshots(machineName: string): Promise<void>;
}
