import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { MachinesService } from './machines.service';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { AlertsService } from '../alerts/alerts.service';

@Controller('machines')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MachinesController {
  constructor(
    private readonly machinesService: MachinesService,
    private readonly alertsService: AlertsService,
  ) {}

  @Post()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  create(@Body() createMachineDto: CreateMachineDto) {
    return this.machinesService.create(createMachineDto);
  }

 @Get()
@Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
findAll() {
  return this.machinesService.findAll();
}

@Get(':id')
@Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
findOne(@Param('id') id: string) {
  return this.machinesService.findOne(id);
}

  // GET /api/v1/machines/:id/kpis?mode=reporting&period=month
  // GET /api/v1/machines/:id/kpis?mode=maintenance
  @Get(':id/kpis')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR)
  async getMachineKpis(
    @Param('id') id: string,
    @Query('mode') mode: 'reporting' | 'maintenance' = 'reporting',
    @Query('period') period: 'day' | 'week' | 'month' | 'quarter' = 'week',
  ) {
    if (mode === 'maintenance') {
      return this.alertsService.getMachineKpisMaintenance(id);
    }
    return this.alertsService.getMachineKpisReporting(id, period);
  }

  @Patch(':id')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  update(@Param('id') id: string, @Body() updateMachineDto: UpdateMachineDto) {
    return this.machinesService.update(id, updateMachineDto);
  }

  @Delete(':id')
  @Roles(Role.SUPER_ADMIN)
  remove(@Param('id') id: string) {
    return this.machinesService.remove(id);
  }
}