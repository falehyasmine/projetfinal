import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  },
})
export class AlertsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(AlertsGateway.name);

  // ─── Connexion client ────────────────────────────
  handleConnection(client: Socket) {
    this.logger.log(` Client connecté : ${client.id}`);
  }

  // ─── Déconnexion client ──────────────────────────
  handleDisconnect(client: Socket) {
    this.logger.log(` Client déconnecté : ${client.id}`);
  }

  // ─── Émettre une nouvelle alerte ─────────────────
  emitNouvelleAlerte(alert: any) {
    this.server.emit('nouvelle_alerte', alert);
    this.logger.log(` Nouvelle alerte émise : ${alert.machineName}`);
  }

  // ─── Émettre un changement de statut ─────────────
  emitStatutChange(alert: any) {
    this.server.emit('statut_alerte', alert);
    this.logger.log(` Statut changé : ${alert.id} → ${alert.statut}`);
  }

  // ─── Émettre KPIs mis à jour ─────────────────────
  emitKpisUpdate(kpis: any) {
    this.server.emit('kpis_update', kpis);
  }
}