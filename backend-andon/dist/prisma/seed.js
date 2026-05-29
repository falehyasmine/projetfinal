"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
const CREDENTIALS = [
    {
        email: 'superadmin@andon.com',
        password: 'S@Admin#Andon2024$X',
        nom: 'System',
        prenom: 'Super Admin',
        role: client_1.Role.SUPER_ADMIN,
        poste: null,
        ligneAffectee: null,
        carteRFID_UID: null,
    },
    {
        email: 'admin.felah@andon.com',
        password: 'Adm!n_F3lah#2024',
        nom: 'Felah',
        prenom: 'Admin',
        role: client_1.Role.ADMIN,
        poste: 'Responsable Maintenance',
        ligneAffectee: null,
        carteRFID_UID: null,
    },
    {
        email: 'youssef.felah@andon.com',
        password: 'Y0uss@F3lah#Sup24!',
        nom: 'Felah',
        prenom: 'Youssef',
        role: client_1.Role.SUPERVISEUR,
        poste: 'Superviseur Production',
        ligneAffectee: 'Ligne_A',
        carteRFID_UID: '166DF604',
    },
    {
        email: 'yessin.felah@andon.com',
        password: 'Y3ss!n_F3l@h#24Sv',
        nom: 'Felah',
        prenom: 'Yessin',
        role: client_1.Role.SUPERVISEUR,
        poste: 'Superviseur Production',
        ligneAffectee: 'Ligne_A',
        carteRFID_UID: '25270604',
    },
    {
        email: 'chaima.felah@andon.com',
        password: 'Ch@!ma_F3l#2024Sv',
        nom: 'Felah',
        prenom: 'Chaima',
        role: client_1.Role.SUPERVISEUR,
        poste: 'Superviseur Production',
        ligneAffectee: 'Ligne_A',
        carteRFID_UID: '97F5F704',
    },
    {
        email: 'yesmin.felah@andon.com',
        password: 'Y3sm!n.F3l@h#24Tc',
        nom: 'Felah',
        prenom: 'Yesmin',
        role: client_1.Role.TECHNICIEN,
        poste: 'Technicien Maintenance',
        ligneAffectee: 'Ligne_A',
        carteRFID_UID: '24FDF804',
    },
    {
        email: 'bechir.daoua@andon.com',
        password: 'B3ch!r_D@0ua#24Tc',
        nom: 'Daoua',
        prenom: 'Mohamed Bechir',
        role: client_1.Role.TECHNICIEN,
        poste: 'Technicien Maintenance',
        ligneAffectee: 'Ligne_A',
        carteRFID_UID: '67340504',
    },
    {
        email: 'mounira.felah@andon.com',
        password: 'M0un!r@_F3l#24Tc',
        nom: 'Felah',
        prenom: 'Mounira',
        role: client_1.Role.TECHNICIEN,
        poste: 'Technicien Maintenance',
        ligneAffectee: 'Ligne_A',
        carteRFID_UID: 'F3D4AA14',
    },
];
async function main() {
    console.log('--- Démarrage du seed ---\n');
    for (const user of CREDENTIALS) {
        await prisma.user.upsert({
            where: { email: user.email },
            update: {},
            create: {
                email: user.email,
                password: await bcrypt.hash(user.password, 12),
                nom: user.nom,
                prenom: user.prenom,
                role: user.role,
                poste: user.poste,
                ligneAffectee: user.ligneAffectee,
                carteRFID_UID: user.carteRFID_UID,
                isActive: true,
            },
        });
        console.log(`[${user.role.padEnd(11)}]  ${user.prenom} ${user.nom}  ->  cree`);
    }
    const ligne = await prisma.ligneProduction.upsert({
        where: { nom: 'Ligne_A' },
        update: {},
        create: {
            nom: 'Ligne_A',
            description: 'Ligne de production principale',
            isActive: true,
        },
    });
    console.log('\nLigne de production  ->  Ligne_A  ->  creee');
    await prisma.machine.upsert({
        where: { id: 'Machine_01' },
        update: { nom: 'Machine 1', ligneId: ligne.id },
        create: {
            id: 'Machine_01',
            nom: 'Machine 1',
            description: 'Machine principale — Ligne_A',
            ligneId: ligne.id,
            isActive: true,
        },
    });
    console.log('Machine              ->  Machine_01  ->  creee');
    const failureCodes = [
        {
            code: 'PWF',
            description: 'Power failure. Check power supply, breakers, and wiring. Reset after inspection.',
            niveauCriticite: 'CRITIQUE',
        },
        {
            code: 'HDF',
            description: 'Heat dissipation failure. Inspect cooling fans, airflow, and heat sinks.',
            niveauCriticite: 'MAJEURE',
        },
        {
            code: 'TWF',
            description: 'Tool wear failure. Inspect tool condition and replace if worn.',
            niveauCriticite: 'MAJEURE',
        },
        {
            code: 'OSF',
            description: 'Overstrain failure. Reduce load, check mechanical alignment and bearings.',
            niveauCriticite: 'CRITIQUE',
        },
        {
            code: 'RNF',
            description: 'Random failure. Run diagnostics and check recent changes.',
            niveauCriticite: 'MINEURE',
        },
        {
            code: 'VIB',
            description: 'Excessive vibration. Inspect mounting, balance, and bearings.',
            niveauCriticite: 'MAJEURE',
        },
        {
            code: 'TEMP',
            description: 'Over-temperature. Verify cooling system and clean vents.',
            niveauCriticite: 'CRITIQUE',
        },
        {
            code: 'AIR',
            description: 'Low air pressure. Check compressor, leaks, and filters.',
            niveauCriticite: 'MAJEURE',
        },
        {
            code: 'HYD',
            description: 'Hydraulic pressure issue. Inspect pump, valves, and fluid level.',
            niveauCriticite: 'CRITIQUE',
        },
        {
            code: 'SENS',
            description: 'Sensor fault. Verify wiring and recalibrate the sensor.',
            niveauCriticite: 'MINEURE',
        },
        {
            code: 'CTRL',
            description: 'Controller error. Restart controller and check firmware logs.',
            niveauCriticite: 'MAJEURE',
        },
    ];
    await prisma.failureCode.createMany({
        data: failureCodes,
        skipDuplicates: true,
    });
    console.log(`Failure codes        ->  ${failureCodes.length}  ->  seeds`);
    const { EscaladeNiveau, AlertStatus, AlertPriority } = await Promise.resolve().then(() => __importStar(require('@prisma/client')));
    await prisma.escaladeConfig.upsert({
        where: { niveau: EscaladeNiveau.TECHNICIEN },
        update: {},
        create: { niveau: EscaladeNiveau.TECHNICIEN, delaiMinutes: 5 },
    });
    await prisma.escaladeConfig.upsert({
        where: { niveau: EscaladeNiveau.SUPERVISEUR },
        update: {},
        create: { niveau: EscaladeNiveau.SUPERVISEUR, delaiMinutes: 15 },
    });
    await prisma.escaladeConfig.upsert({
        where: { niveau: EscaladeNiveau.ADMIN },
        update: {},
        create: { niveau: EscaladeNiveau.ADMIN, delaiMinutes: 30 },
    });
    console.log('\nEscalade configs     ->  3 niveaux  ->  crees');
    const alert = await prisma.alert.create({
        data: {
            machineName: 'Machine_01',
            ligneProduction: 'Ligne_A',
            priority: AlertPriority.CRITIQUE,
            statut: AlertStatus.EN_COURS,
            description: 'Température capteur hors seuil',
        },
    });
    for (const niveau of [
        EscaladeNiveau.TECHNICIEN,
        EscaladeNiveau.SUPERVISEUR,
        EscaladeNiveau.ADMIN,
    ]) {
        await prisma.escalade.create({
            data: {
                alertId: alert.id,
                niveau,
                message: `Notification automatique niveau ${niveau}`,
            },
        });
    }
    console.log('Alert + escalades    ->  machine-1  ->  crees');
    console.log('\n--------------------------------------------------------------');
    console.log('CREDENTIALS — A TRANSMETTRE AU CLIENT EN SECURITE');
    console.log('--------------------------------------------------------------');
    console.log('\n[SUPER_ADMIN]');
    console.log('  Email    : superadmin@andon.com');
    console.log('  Password : S@Admin#Andon2024$X');
    console.log('\n[ADMIN]');
    console.log('  Email    : admin.felah@andon.com');
    console.log('  Password : Adm!n_F3lah#2024');
    console.log('\n[SUPERVISEURS]');
    console.log('  Youssef Felah');
    console.log('    Email    : youssef.felah@andon.com');
    console.log('    Password : Y0uss@F3lah#Sup24!');
    console.log('    RFID     : 166DF604');
    console.log('  Yessin Felah');
    console.log('    Email    : yessin.felah@andon.com');
    console.log('    Password : Y3ss!n_F3l@h#24Sv');
    console.log('    RFID     : 25270604');
    console.log('  Chaima Felah');
    console.log('    Email    : chaima.felah@andon.com');
    console.log('    Password : Ch@!ma_F3l#2024Sv');
    console.log('    RFID     : 97F5F704');
    console.log('\n[TECHNICIENS]');
    console.log('  Yesmin Felah');
    console.log('    Email    : yesmin.felah@andon.com');
    console.log('    Password : Y3sm!n.F3l@h#24Tc');
    console.log('    RFID     : 24FDF804');
    console.log('  Mohamed Bechir Daoua');
    console.log('    Email    : bechir.daoua@andon.com');
    console.log('    Password : B3ch!r_D@0ua#24Tc');
    console.log('    RFID     : 67340504');
    console.log('  Mounira Felah');
    console.log('    Email    : mounira.felah@andon.com');
    console.log('    Password : M0un!r@_F3l#24Tc');
    console.log('    RFID     : F3D4AA14');
    console.log('\n--------------------------------------------------------------');
    console.log('AVERTISSEMENT : Demander a chaque utilisateur de changer');
    console.log('son mot de passe a la premiere connexion.');
    console.log('Supprimer ce fichier seed apres livraison en production.');
    console.log('--------------------------------------------------------------');
    console.log('\n--- Seed termine avec succes ---\n');
}
main()
    .catch((e) => {
    console.error('Erreur seed :', e);
    process.exit(1);
})
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map