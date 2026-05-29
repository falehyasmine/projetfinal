import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateEscalationDelayDto {
  @IsInt()
  @Min(0)
  technicienDelay: number;

  @IsInt()
  @Min(0)
  superviseurDelay: number;

  @IsInt()
  @Min(0)
  adminDelay: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  reminderInterval?: number;
}
