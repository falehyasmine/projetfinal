import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { SensorsService } from './sensors.service';
import { CreateSensorDto } from './dto/create-sensor.dto';

@Controller('sensors')
export class SensorsController {
  constructor(private readonly sensorsService: SensorsService) {}

  // ← ESP32 envoie ici
  @Post()
  create(@Body() dto: CreateSensorDto) {
    return this.sensorsService.create(dto);
  }

  // ← Toutes les données
  @Get()
  findAll() {
    return this.sensorsService.findAll();
  }

  // ← Dernière valeur
  @Get('latest')
  findLatest() {
    return this.sensorsService.findLatest();
  }

  // ← Dernières valeurs pour la page monitoring (4 graphes)
  @Get('latest-monitoring')
  findLatestMonitoringValues() {
    return this.sensorsService.findLatestMonitoringValues();
  }

  // ← Agrégation pour dashboard (dernières valeurs)
  @Get('dashboard-stats')
  getDashboardStats() {
    return this.sensorsService.getDashboardStats();
  }

  // ← Par machine
  @Get('machine/:name')
  findByMachine(@Param('name') name: string) {
    return this.sensorsService.findByMachine(name);
  }
}
