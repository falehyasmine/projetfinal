import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SensorsModule } from './sensors/sensors.module';
import { ProductionLinesModule } from './production-lines/production-lines.module';
import { MqttModule } from './mqtt/mqtt.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AlertsModule } from './alerts/alerts.module';
import { GatewayModule } from './gateway/gateway.module';
import { ChatModule } from './chat/chat.module';
import { FailureCodesModule } from './failure-codes/failure-codes.module';
import { MachinesModule } from './machines/machines.module';
import { EscaladesModule } from './escalades/escalades.module'; // ← add
import { PredictionsModule } from './predictions/predictions.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    AlertsModule, 
    GatewayModule,  
    SensorsModule,
    ChatModule,
    ProductionLinesModule,
    MqttModule,
    FailureCodesModule,
    MachinesModule,
   EscaladesModule,
    PredictionsModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}