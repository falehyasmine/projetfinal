"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
// prisma/seed.ts
var client_1 = require("@prisma/client");
var bcrypt = require("bcryptjs");
var prisma = new client_1.PrismaClient();
var CREDENTIALS = [
    // ── SUPER ADMIN ──────────────────────────────────────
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
    // ── ADMIN ────────────────────────────────────────────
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
    // ── SUPERVISEURS ─────────────────────────────────────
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
    // ── TECHNICIENS ──────────────────────────────────────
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
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var _i, CREDENTIALS_1, user, _a, _b, ligne, failureCodes, _c, EscaladeNiveau, AlertStatus, AlertPriority, alert, _d, _e, niveau;
        var _f, _g;
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    console.log('--- Démarrage du seed ---\n');
                    _i = 0, CREDENTIALS_1 = CREDENTIALS;
                    _h.label = 1;
                case 1:
                    if (!(_i < CREDENTIALS_1.length)) return [3 /*break*/, 5];
                    user = CREDENTIALS_1[_i];
                    _b = (_a = prisma.user).upsert;
                    _f = {
                        where: { email: user.email },
                        update: {}
                    };
                    _g = {
                        email: user.email
                    };
                    return [4 /*yield*/, bcrypt.hash(user.password, 12)];
                case 2: return [4 /*yield*/, _b.apply(_a, [(_f.create = (_g.password = _h.sent(),
                            _g.nom = user.nom,
                            _g.prenom = user.prenom,
                            _g.role = user.role,
                            _g.poste = user.poste,
                            _g.ligneAffectee = user.ligneAffectee,
                            _g.carteRFID_UID = user.carteRFID_UID,
                            _g.isActive = true,
                            _g),
                            _f)])];
                case 3:
                    _h.sent();
                    console.log("[".concat(user.role.padEnd(11), "]  ").concat(user.prenom, " ").concat(user.nom, "  ->  cree"));
                    _h.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 1];
                case 5: return [4 /*yield*/, prisma.ligneProduction.upsert({
                        where: { nom: 'Ligne_A' },
                        update: {},
                        create: {
                            nom: 'Ligne_A',
                            description: 'Ligne de production principale',
                            isActive: true,
                        },
                    })];
                case 6:
                    ligne = _h.sent();
                    console.log('\nLigne de production  ->  Ligne_A  ->  creee');
                    // ─── MACHINE ──────────────────────────────────────────
                    // Nom identique à ce que l'ESP32 envoie dans payload.machineId
                    return [4 /*yield*/, prisma.machine.upsert({
                            where: { id: 'Machine_01' },
                            update: { nom: 'Machine 1', ligneId: ligne.id },
                            create: {
                                id: 'Machine_01',
                                nom: 'Machine 1', // ← correspond à l'ESP32/MQTT
                                description: 'Machine principale — Ligne_A',
                                ligneId: ligne.id,
                                isActive: true,
                            },
                        })];
                case 7:
                    // ─── MACHINE ──────────────────────────────────────────
                    // Nom identique à ce que l'ESP32 envoie dans payload.machineId
                    _h.sent();
                    console.log('Machine              ->  Machine_01  ->  creee');
                    failureCodes = [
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
                    return [4 /*yield*/, prisma.failureCode.createMany({
                            data: failureCodes,
                            skipDuplicates: true,
                        })];
                case 8:
                    _h.sent();
                    console.log("Failure codes        ->  ".concat(failureCodes.length, "  ->  seeds"));
                    return [4 /*yield*/, Promise.resolve().then(function () { return require('@prisma/client'); })];
                case 9:
                    _c = _h.sent(), EscaladeNiveau = _c.EscaladeNiveau, AlertStatus = _c.AlertStatus, AlertPriority = _c.AlertPriority;
                    return [4 /*yield*/, prisma.escaladeConfig.upsert({
                            where: { niveau: EscaladeNiveau.TECHNICIEN },
                            update: {},
                            create: { niveau: EscaladeNiveau.TECHNICIEN, delaiMinutes: 5 },
                        })];
                case 10:
                    _h.sent();
                    return [4 /*yield*/, prisma.escaladeConfig.upsert({
                            where: { niveau: EscaladeNiveau.SUPERVISEUR },
                            update: {},
                            create: { niveau: EscaladeNiveau.SUPERVISEUR, delaiMinutes: 15 },
                        })];
                case 11:
                    _h.sent();
                    return [4 /*yield*/, prisma.escaladeConfig.upsert({
                            where: { niveau: EscaladeNiveau.ADMIN },
                            update: {},
                            create: { niveau: EscaladeNiveau.ADMIN, delaiMinutes: 30 },
                        })];
                case 12:
                    _h.sent();
                    console.log('\nEscalade configs     ->  3 niveaux  ->  crees');
                    return [4 /*yield*/, prisma.alert.create({
                            data: {
                                machineName: 'Machine_01',
                                ligneProduction: 'Ligne_A',
                                priority: AlertPriority.CRITIQUE,
                                statut: AlertStatus.EN_COURS,
                                description: 'Température capteur hors seuil',
                            },
                        })];
                case 13:
                    alert = _h.sent();
                    _d = 0, _e = [
                        EscaladeNiveau.TECHNICIEN,
                        EscaladeNiveau.SUPERVISEUR,
                        EscaladeNiveau.ADMIN,
                    ];
                    _h.label = 14;
                case 14:
                    if (!(_d < _e.length)) return [3 /*break*/, 17];
                    niveau = _e[_d];
                    return [4 /*yield*/, prisma.escalade.create({
                            data: {
                                alertId: alert.id,
                                niveau: niveau,
                                message: "Notification automatique niveau ".concat(niveau),
                            },
                        })];
                case 15:
                    _h.sent();
                    _h.label = 16;
                case 16:
                    _d++;
                    return [3 /*break*/, 14];
                case 17:
                    console.log('Alert + escalades    ->  machine-1  ->  crees');
                    // ─── RESUME CREDENTIALS ───────────────────────────────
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
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error('Erreur seed :', e);
    process.exit(1);
})
    .finally(function () { return prisma.$disconnect(); });
