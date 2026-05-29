import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { FailureCodesService } from './failure-codes.service';
import { CreateFailureCodeDto } from './dto/create-failure-code.dto';
import { UpdateFailureCodeDto } from './dto/update-failure-code.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('failure-codes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FailureCodesController {
  constructor(private readonly failureCodesService: FailureCodesService) {}

  @Post()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  create(@Body() createFailureCodeDto: CreateFailureCodeDto) {
    return this.failureCodesService.create(createFailureCodeDto);
  }

  @Get()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  findAll() {
    return this.failureCodesService.findAll();
  }

  @Get(':id')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.SUPERVISEUR, Role.TECHNICIEN)
  findOne(@Param('id') id: string) {
    return this.failureCodesService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  update(@Param('id') id: string, @Body() updateFailureCodeDto: UpdateFailureCodeDto) {
    return this.failureCodesService.update(id, updateFailureCodeDto);
  }

  @Delete(':id')
  @Roles(Role.SUPER_ADMIN)
  remove(@Param('id') id: string) {
    return this.failureCodesService.remove(id);
  }
}