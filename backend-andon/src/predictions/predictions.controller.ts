import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { PredictionsService } from './predictions.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('predictions')
export class PredictionsController {
  constructor(private readonly predictionsService: PredictionsService) {}

  @Get('intelligent-control')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  getIntelligentControlSummary(
    @Query('machineName') machineName?: string,
    @Query('machineId') machineId?: string,
  ) {
    return this.predictionsService.getIntelligentControlSummary(
      machineName ?? machineId,
    );
  }
}
