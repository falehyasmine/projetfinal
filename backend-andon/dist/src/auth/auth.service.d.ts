import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    private configService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
            nom: string;
            prenom: string;
            role: import(".prisma/client").Role;
            poste: string;
            ligneAffectee: string;
        };
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    refreshTokens(userId: string, refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    getMe(userId: string): Promise<{
        id: string;
        createdAt: Date;
        nom: string;
        isActive: boolean;
        updatedAt: Date;
        email: string;
        prenom: string;
        role: import(".prisma/client").Role;
        poste: string;
        ligneAffectee: string;
        carteRFID_UID: string;
    }>;
    private generateTokens;
    private updateRefreshToken;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        success: boolean;
        message: string;
        resetLink?: undefined;
    } | {
        success: boolean;
        message: string;
        resetLink: string;
    }>;
    changePassword(userId: string, currentPassword: string, newPassword: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
