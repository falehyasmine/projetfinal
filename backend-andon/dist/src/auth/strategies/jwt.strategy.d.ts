import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    private configService;
    private prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    validate(payload: any): Promise<{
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
}
export {};
