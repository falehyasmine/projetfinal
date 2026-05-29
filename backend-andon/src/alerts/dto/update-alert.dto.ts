import { IsEnum, IsOptional, IsString } from 'class-validator';
import { AlertStatus, AlertPriority } from '@prisma/client';

export class UpdateAlertDto {
  @IsOptional()
  @IsEnum(AlertStatus)
  statut?: AlertStatus;

  @IsOptional()
  @IsEnum(AlertPriority)
  priority?: AlertPriority;

  @IsOptional()
  @IsString()
  technicienId?: string;

  @IsOptional()
  @IsString()
  failureType?: string;

  @IsOptional()
  @IsString()
  descriptionResolution?: string;

}