import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { UpdateEscalationDelayDto } from './dto/update-escalation-delay.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('settings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('escalation-delays')
  @Roles(Role.SUPER_ADMIN)
  getEscalationDelays() {
    return this.settingsService.getEscalationDelays();
  }

  @Patch('escalation-delays')
  @Roles(Role.SUPER_ADMIN)
  updateEscalationDelays(@Body() updateEscalationDelayDto: UpdateEscalationDelayDto) {
    return this.settingsService.updateEscalationDelays(updateEscalationDelayDto);
  }
}