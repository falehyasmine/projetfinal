import { AlertPriority } from '@prisma/client';
export declare class CreateAlertDto {
    machineName: string;
    ligneProduction: string;
    failureType?: string;
    description?: string;
    priority?: AlertPriority;
}
