import { Module } from '@nestjs/common';
import { MqttService } from './mqtt.service';
import { PrismaModule } from '../prisma/prisma.module';
import { GatewayModule } from '../gateway/gateway.module';

@Module({
  imports: [PrismaModule, GatewayModule],
  providers: [MqttService],
  exports: [MqttService],
})
export class MqttModule {}