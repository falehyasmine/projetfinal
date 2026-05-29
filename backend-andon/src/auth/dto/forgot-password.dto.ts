import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class ForgotPasswordDto {
  @IsNotEmpty({ message: 'Email requis' })
  @IsString({ message: 'Email doit être une chaîne' })
  @Matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: 'Email invalide' })
  email: string;
}
