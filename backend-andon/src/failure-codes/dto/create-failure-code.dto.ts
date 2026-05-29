import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateFailureCodeDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsOptional()
  niveauCriticite?: string;
}