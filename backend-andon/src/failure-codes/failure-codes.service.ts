import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFailureCodeDto } from './dto/create-failure-code.dto';
import { UpdateFailureCodeDto } from './dto/update-failure-code.dto';

@Injectable()
export class FailureCodesService {
  constructor(private prisma: PrismaService) {}

  async create(createFailureCodeDto: CreateFailureCodeDto) {
    try {
      return await this.prisma.failureCode.create({
        data: createFailureCodeDto,
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('Un code de panne avec ce code existe déjà');
      }
      throw error;
    }
  }

  async findAll() {
    return await this.prisma.failureCode.findMany({
      where: { isActive: true },
      orderBy: { code: 'asc' },
    });
  }

  async findOne(id: string) {
    const failureCode = await this.prisma.failureCode.findUnique({
      where: { id },
      include: {
        alerts: true,
      },
    });

    if (!failureCode) {
      throw new NotFoundException(`Code de panne avec l'id ${id} introuvable`);
    }

    return failureCode;
  }

  async update(id: string, updateFailureCodeDto: UpdateFailureCodeDto) {
    try {
      return await this.prisma.failureCode.update({
        where: { id },
        data: updateFailureCodeDto,
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Code de panne avec l'id ${id} introuvable`);
      }
      if (error.code === 'P2002') {
        throw new ConflictException('Un code de panne avec ce code existe déjà');
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.failureCode.update({
        where: { id },
        data: { isActive: false },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Code de panne avec l'id ${id} introuvable`);
      }
      throw error;
    }
  }
}