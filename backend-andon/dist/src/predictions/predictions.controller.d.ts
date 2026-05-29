import { PredictionsService } from './predictions.service';
export declare class PredictionsController {
    private readonly predictionsService;
    constructor(predictionsService: PredictionsService);
    getIntelligentControlSummary(machineName?: string, machineId?: string): Promise<{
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
        }, unknown> & {};
        latestAnomaly: import("@prisma/client/runtime").GetResult<{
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
}
