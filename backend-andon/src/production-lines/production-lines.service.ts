
import { Injectable } from '@nestjs/common';
import { CreateProductionLineDto } from './dto/create-production-line.dto';
import { UpdateProductionLineDto } from './dto/update-production-line.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductionLinesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductionLineDto: CreateProductionLineDto) {
    return this.prisma.ligneProduction.create({ data: createProductionLineDto });
  }

  async findAll() {
    return this.prisma.ligneProduction.findMany();
  }

  async findOne(id: string) {
    return this.prisma.ligneProduction.findUnique({ where: { id } });
  }

  async update(id: string, updateProductionLineDto: UpdateProductionLineDto) {
    return this.prisma.ligneProduction.update({ where: { id }, data: updateProductionLineDto });
  }

  async remove(id: string) {
    return this.prisma.ligneProduction.delete({ where: { id } });
  }
}
