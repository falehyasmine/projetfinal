import { Controller, Get, Post, Patch, Param, Body, UseGuards, Query } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { CreateAlertDto } from './dto/create-alert.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role, AlertStatus, EscaladeNiveau } from '@prisma/client';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  // POST /api/v1/alerts → Opérateur/Technicien déclenche une alerte
  @Post()
  @Roles(Role.OPERATEUR, Role.TECHNICIEN, Role.ADMIN, Role.SUPER_ADMIN)
  create(@Body() dto: CreateAlertDto) {
    return this.alertsService.create(dto);
  }

  // GET /api/v1/alerts → Lister toutes les alertes
  @Get()
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  findAll(@Query('statut') statut?: AlertStatus) {
    return this.alertsService.findAll(statut);
  }

  // GET /api/v1/alerts/kpis → KPIs globaux
  @Get('kpis')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.SUPERVISEUR)
  getKpis(@Query('machineName') machineName?: string) {
    return this.alertsService.getKpis(machineName);
  }

  // POST /api/v1/alerts/kpis/generate-snapshots → Génération manuelle des snapshots
  @Post('kpis/generate-snapshots')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  generateSnapshots() {
    return this.alertsService.generateKpiSnapshots();
  }

  // GET /api/v1/alerts/:id → Détail d'une alerte
  @Get(':id')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  findOne(@Param('id') id: string) {
    return this.alertsService.findOne(id);
  }

  // PATCH /api/v1/alerts/:id/acquitter → Technicien badge
  @Patch(':id/acquitter')
  @Roles(Role.TECHNICIEN, Role.ADMIN, Role.SUPER_ADMIN)
  acquitter(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.alertsService.acquitter(id, userId);
  }

  // PATCH /api/v1/alerts/:id/demarrer → Début intervention
  @Patch(':id/demarrer')
  @Roles(Role.TECHNICIEN, Role.ADMIN, Role.SUPER_ADMIN)
  demarrer(@Param('id') id: string) {
    return this.alertsService.demarrerIntervention(id);
  }

  // PATCH /api/v1/alerts/:id/resoudre → Résolution
  @Patch(':id/resoudre')
  @Roles(Role.TECHNICIEN, Role.ADMIN, Role.SUPER_ADMIN)
  resoudre(
    @Param('id') id: string,
    @Body('descriptionResolution') descriptionResolution: string,
    @Body('failureType') failureType: string,
  ) {
    return this.alertsService.resoudre(id, descriptionResolution, failureType);
  }

  // PATCH /api/v1/alerts/:id/annuler → Annuler
  @Patch(':id/annuler')
  @Roles(Role.OPERATEUR, Role.ADMIN, Role.SUPER_ADMIN, Role.SUPERVISEUR)
  annuler(@Param('id') id: string) {
    return this.alertsService.annuler(id);
  }
  
  // POST /api/v1/alerts/:id/escalade → Enregistrer une escalade
  @Post(':id/escalade')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  createEscalade(
    @Param('id') id: string,
    @Body('niveau') niveau: EscaladeNiveau,
    @Body('message') message?: string,
  ) {
    return this.alertsService.createEscalade(id, niveau, message);
  }
  
  // GET /api/v1/alerts/:id/escalades → Lister les escalades d'une alerte
  @Get(':id/escalades')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  getEscalades(@Param('id') id: string) {
    return this.alertsService.getEscalades(id);
  }
}