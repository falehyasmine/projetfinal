import { PrismaService } from '../prisma/prisma.service';
export declare class ChatService {
    private prisma;
    constructor(prisma: PrismaService);
    createSession(userId: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    addMessage(sessionId: string, role: string, content: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        sessionId: string;
        role: string;
        content: string;
        createdAt: Date;
    }, unknown> & {}>;
    getSessionMessages(sessionId: string): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        sessionId: string;
        role: string;
        content: string;
        createdAt: Date;
    }, unknown> & {})[]>;
    getOrCreateSession(userId: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    answerQuestion(question: string, userId: string): Promise<{
        question: string;
        answer: any;
        sessionId: string;
        queryType: string;
        timestamp: Date;
    } | {
        question: string;
        answer: string;
        queryType: string;
        timestamp: Date;
        sessionId?: undefined;
    }>;
    getUserSessions(userId: string): Promise<({
        _count: {
            messages: number;
        };
        messages: {
            content: string;
            createdAt: Date;
        }[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {})[]>;
    getDatabaseContext(): Promise<{
        timestamp: string;
        machines: {
            total: number;
            actives: number;
            data: ({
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
            }, unknown> & {})[];
        };
        lignesProduction: {
            total: number;
            actives: number;
            data: ({
                machines: (import("@prisma/client/runtime").GetResult<{
                    id: string;
                    nom: string;
                    description: string | null;
                    isActive: boolean;
                    ligneId: string;
                    createdAt: Date;
                    updatedAt: Date;
                }, unknown> & {})[];
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                nom: string;
                description: string | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {})[];
        };
        alerts: {
            total: number;
            actives: number;
            recent: ({
                technicien: {
                    nom: string;
                    prenom: string;
                    role: import(".prisma/client").Role;
                };
                failureCode: import("@prisma/client/runtime").GetResult<{
                    id: string;
                    code: string;
                    description: string;
                    niveauCriticite: string | null;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                }, unknown> & {};
                escalades: (import("@prisma/client/runtime").GetResult<{
                    id: string;
                    alertId: string;
                    niveau: import(".prisma/client").EscaladeNiveau;
                    notifiedAt: Date;
                    message: string | null;
                }, unknown> & {})[];
            } & import("@prisma/client/runtime").GetResult<{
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
            byStatus: (import(".prisma/client").Prisma.PickArray<import(".prisma/client").Prisma.AlertGroupByOutputType, "statut"[]> & {
                _count: number;
            })[];
        };
        users: {
            total: number;
            actifs: number;
            data: {
                id: string;
                nom: string;
                prenom: string;
                email: string;
                role: import(".prisma/client").Role;
                poste: string;
                ligneAffectee: string;
                isActive: boolean;
                createdAt: Date;
            }[];
            byRole: (import(".prisma/client").Prisma.PickArray<import(".prisma/client").Prisma.UserGroupByOutputType, "role"[]> & {
                _count: number;
            })[];
        };
        failureCodes: {
            total: number;
            data: ({
                _count: {
                    alerts: number;
                };
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                code: string;
                description: string;
                niveauCriticite: string | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {})[];
        };
        sensorData: {
            recent: ({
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
            }, unknown> & {})[];
        };
        predictions: {
            recent: ({
                machine: {
                    nom: string;
                    ligne: {
                        nom: string;
                    };
                };
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                machineId: string;
                score: number;
                typePredit: string | null;
                niveau: string;
                declenchee: boolean;
                details: import(".prisma/client").Prisma.JsonValue | null;
                predictedClass: number | null;
                predictedLabel: string | null;
                confidence: number | null;
                estimatedFailureAt: string | null;
                trigger: string | null;
                actionRequired: string | null;
                probabilities: import(".prisma/client").Prisma.JsonValue | null;
                modeFlags: import(".prisma/client").Prisma.JsonValue | null;
                createdAt: Date;
            }, unknown> & {})[];
            highRisk: number;
        };
        escalades: {
            recent: ({
                alert: {
                    machineName: string;
                    ligneProduction: string;
                    statut: import(".prisma/client").AlertStatus;
                };
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                alertId: string;
                niveau: import(".prisma/client").EscaladeNiveau;
                notifiedAt: Date;
                message: string | null;
            }, unknown> & {})[];
        };
        statistics: {
            machinesByLine: (import(".prisma/client").Prisma.PickArray<import(".prisma/client").Prisma.MachineGroupByOutputType, "ligneId"[]> & {
                _count: number;
            })[];
        };
    }>;
}
