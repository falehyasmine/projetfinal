import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
export declare class PredictionsService {
    private prisma;
    constructor(prisma: PrismaService);
    getIntelligentControlSummary(machineKey?: string): Promise<{
        machine: {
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
        }, unknown> & {};
        latestPrediction: import("@prisma/client/runtime").GetResult<{
            id: string;
            machineId: string;
            score: number;
            typePredit: string | null;
            niveau: string;
            declenchee: boolean;
            details: Prisma.JsonValue | null;
            predictedClass: number | null;
            predictedLabel: string | null;
            confidence: number | null;
            estimatedFailureAt: string | null;
            trigger: string | null;
            actionRequired: string | null;
            probabilities: Prisma.JsonValue | null;
            modeFlags: Prisma.JsonValue | null;
            createdAt: Date;
        }, unknown> & {};
        latestAnomaly: import("@prisma/client/runtime").GetResult<{
            id: string;
            machineId: string;
            score: number;
            typePredit: string | null;
            niveau: string;
            declenchee: boolean;
            details: Prisma.JsonValue | null;
            predictedClass: number | null;
            predictedLabel: string | null;
            confidence: number | null;
            estimatedFailureAt: string | null;
            trigger: string | null;
            actionRequired: string | null;
            probabilities: Prisma.JsonValue | null;
            modeFlags: Prisma.JsonValue | null;
            createdAt: Date;
        }, unknown> & {};
        weeklyFailures: {
            data: {
                day: string;
                count: number;
            }[];
            total: number;
            peakDay: string;
        };
        updatedAt: string;
    }>;
    private findMachine;
    private getWeeklyFailures;
    private isFailure;
    private isAnomalyRow;
    private buildDateKey;
}
