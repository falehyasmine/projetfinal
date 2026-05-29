import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from '@prisma/client';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        id: string;
        createdAt: Date;
        nom: string;
        isActive: boolean;
        updatedAt: Date;
        email: string;
        prenom: string;
        role: Role;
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
        role: Role;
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
        role: Role;
        poste: string;
        ligneAffectee: string;
        carteRFID_UID: string;
    }>;
    toggleActive(id: string): Promise<{
        id: string;
        createdAt: Date;
        nom: string;
        isActive: boolean;
        updatedAt: Date;
        email: string;
        prenom: string;
        role: Role;
        poste: string;
        ligneAffectee: string;
        carteRFID_UID: string;
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        id: string;
        createdAt: Date;
        nom: string;
        isActive: boolean;
        updatedAt: Date;
        email: string;
        prenom: string;
        role: Role;
        poste: string;
        ligneAffectee: string;
        carteRFID_UID: string;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
