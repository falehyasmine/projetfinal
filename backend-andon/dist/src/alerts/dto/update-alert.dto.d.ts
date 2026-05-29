import { AlertStatus, AlertPriority } from '@prisma/client';
export declare class UpdateAlertDto {
    statut?: AlertStatus;
    priority?: AlertPriority;
    technicienId?: string;
    failureType?: string;
    descriptionResolution?: string;
}
