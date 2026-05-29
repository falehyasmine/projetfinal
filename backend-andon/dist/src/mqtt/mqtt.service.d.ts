import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AlertsGateway } from '../gateway/alerts.gateway';
export declare class MqttService implements OnModuleInit, OnModuleDestroy {
    private prisma;
    private gateway;
    private client;
    constructor(prisma: PrismaService, gateway: AlertsGateway);
    onModuleInit(): void;
    private buildMachineNameVariants;
    private findMachineByDeviceId;
    private toFailureCode;
    private toFailureLabel;
    private toRiskLevel;
    private toAnomalyLevel;
    private calculerKpis;
    private saveKpiSnapshot;
    private getEscaladeConfig;
    private resolveEscaladeNiveau;
    onModuleDestroy(): void;
}
