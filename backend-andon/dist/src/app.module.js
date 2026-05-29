"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const sensors_module_1 = require("./sensors/sensors.module");
const production_lines_module_1 = require("./production-lines/production-lines.module");
const mqtt_module_1 = require("./mqtt/mqtt.module");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const alerts_module_1 = require("./alerts/alerts.module");
const gateway_module_1 = require("./gateway/gateway.module");
const chat_module_1 = require("./chat/chat.module");
const failure_codes_module_1 = require("./failure-codes/failure-codes.module");
const machines_module_1 = require("./machines/machines.module");
const escalades_module_1 = require("./escalades/escalades.module");
const predictions_module_1 = require("./predictions/predictions.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            alerts_module_1.AlertsModule,
            gateway_module_1.GatewayModule,
            sensors_module_1.SensorsModule,
            chat_module_1.ChatModule,
            production_lines_module_1.ProductionLinesModule,
            mqtt_module_1.MqttModule,
            failure_codes_module_1.FailureCodesModule,
            machines_module_1.MachinesModule,
            escalades_module_1.EscaladesModule,
            predictions_module_1.PredictionsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map