import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        success: boolean;
        message: string;
        resetLink?: undefined;
    } | {
        success: boolean;
        message: string;
        resetLink: string;
    }>;
    changePassword(dto: ChangePasswordDto): Promise<{
        success: boolean;
        message: string;
    }>;
}
