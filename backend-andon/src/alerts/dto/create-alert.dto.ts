import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { AlertPriority } from '@prisma/client';

export class CreateAlertDto {
  @IsString()
  @IsNotEmpty()
  machineName: string;

  @IsString()
  @IsNotEmpty()
  ligneProduction: string;

  @IsOptional()
  @IsString()
  failureType?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(AlertPriority)
  priority?: AlertPriority;
}