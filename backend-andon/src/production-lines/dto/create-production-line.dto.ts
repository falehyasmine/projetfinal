import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateProductionLineDto {
  @IsString()
  nom: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
