import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';

@Injectable()
export class MachinesService {
  constructor(private prisma: PrismaService) {}

  async create(createMachineDto: CreateMachineDto) {
    return this.prisma.machine.create({
      data: createMachineDto,
      include: {
        ligne: true,
      },
    });
  }

  async findAll() {
    return this.prisma.machine.findMany({
      include: {
        ligne: {
          select: {
            id: true,
            nom: true,
          },
        },
      },
      orderBy: { nom: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.machine.findUnique({
      where: { id },
      include: {
        ligne: true,
        sensorData: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
  }

  async update(id: string, updateMachineDto: UpdateMachineDto) {
    return this.prisma.machine.update({
      where: { id },
      data: updateMachineDto,
      include: {
        ligne: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.machine.delete({
      where: { id },
    });
  }
}