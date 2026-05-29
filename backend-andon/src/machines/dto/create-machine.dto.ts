import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateMachineDto {
  @IsString()
  nom: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  ligneId: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
