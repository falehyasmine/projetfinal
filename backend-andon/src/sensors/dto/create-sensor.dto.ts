import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSensorDto {
  @IsString()
  machineId: string;

  @IsNumber()
  @IsOptional()
  airTempK?: number;

  @IsNumber()
  @IsOptional()
  machineTempK?: number;

  @IsNumber()
  @IsOptional()
  motorRPM?: number;

  @IsNumber()
  @IsOptional()
  toolWear?: number;
}