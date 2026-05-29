import { Module } from '@nestjs/common';
import { EscaladesService } from './escalades.service';
import { EscaladesController } from './escalades.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EscaladesController],
  providers: [EscaladesService],
})
export class EscaladesModule {}
