import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: any): Promise<{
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
    findAll(): Promise<{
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
    }[]>;
    findOne(id: string): Promise<{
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
    update(id: string, data: any): Promise<{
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
    remove(id: string): Promise<{
        message: string;
    }>;
    toggleActive(id: string): Promise<{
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
    findByRFID(uid: string): Promise<{
        id: string;
        nom: string;
        prenom: string;
        role: import(".prisma/client").Role;
        carteRFID_UID: string;
        isActive: boolean;
    }>;
}
