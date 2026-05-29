import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { EscaladesService } from './escalades.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('escalades')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EscaladesController {
  constructor(private readonly escaladeService: EscaladesService) {}

  @Get()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR)
  findAll() {
    return this.escaladeService.findAll();
  }

  @Get('settings')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR)
  getSettings() {
    return this.escaladeService.getSettings();
  }

  @Post('settings')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  updateSettings(@Body() settings: any[]) {
    return this.escaladeService.updateSettings(settings);
  }
}