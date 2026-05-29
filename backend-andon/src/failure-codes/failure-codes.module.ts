import { Module } from '@nestjs/common';
import { FailureCodesController } from './failure-codes.controller';
import { FailureCodesService } from './failure-codes.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [FailureCodesController],
  providers: [FailureCodesService],
  exports: [FailureCodesService],
})
export class FailureCodesModule {}
